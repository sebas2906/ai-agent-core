import { Injectable } from '@nestjs/common';
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { OpenAIEmbeddings } from "@langchain/openai";
import { DatabaseService } from 'src/database/database.service';

export const BusinessInfoSchema = z.object({
    business_id: z.string(),
    name: z.string(),
    description: z.string(),
    founded_date: z.string(),
    address: z.object({
        street: z.string(),
        city: z.string(),
        state: z.string(),
        postal_code: z.string(),
        country: z.string(),
    }),
    contact_details: z.object({
        email: z.string().email(),
        phone_number: z.string(),
        website: z.string().url().optional(),
    }),
    opening_hours: z.array(
        z.object({
            day: z.enum([
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ]),
            open_time: z.string(), // Ej: "09:00"
            close_time: z.string(), // Ej: "22:00"
            is_closed: z.boolean().default(false),
        })
    ),
    social_media: z.object({
        facebook: z.string().url().optional(),
        instagram: z.string().url().optional(),
        tiktok: z.string().url().optional(),
    })
});

type BusinessInfo = z.infer<typeof BusinessInfoSchema>;

@Injectable()
export class SoftwareBusinessDbService {

    parserBusinessInfo = StructuredOutputParser.fromZodSchema(z.array(BusinessInfoSchema));

    constructor(private db: DatabaseService) {}

    async createBusinessData(data: BusinessInfo) {
        const dataWithSummary = {
            pageContent: this.createBusinessSummary(data),
            metadata: { ...data }
        }

        await MongoDBAtlasVectorSearch.fromDocuments(
            [dataWithSummary as any],
            new OpenAIEmbeddings(),
            {
                collection: this.db.db.collection(process.env.DB_BUSINESS_COLLECTION!),
                indexName: "vector_index",
                textKey: "embedding_text",
                embeddingKey: "embedding"
            }
        ).catch(err => {
            console.error(err);
            throw `Error adding business Data`;
        });
        console.log("Successfully processed saved Restaurant record:", dataWithSummary.metadata.business_id);
        return true
    }

    private createBusinessSummary(data: BusinessInfo): string {
        const {
            business_id,
            name,
            description,
            founded_date,
            address,
            contact_details,
            opening_hours,
            social_media,
        } = data;

        const fullAddress = [
            address.street,
            `${address.postal_code} ${address.city}`,
            address.state,
            address.country,
        ].filter(Boolean).join(", ");

        const website = contact_details.website ?? "N/A";

        const daySequence = [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
        ] as const;

        const hoursText =
            opening_hours && opening_hours.length
                ? daySequence
                    .map((d) => {
                        const h = opening_hours.find((x) => x.day === d);
                        if (!h) return `- ${d}: Not provided`;
                        if (h.is_closed) return `- ${d}: Closed`;
                        const range =
                            h.open_time && h.close_time
                                ? `${h.open_time}–${h.close_time}`
                                : "Closed";
                        return `- ${d}: ${range}`;
                    })
                    .join("\n")
                : "No opening hours provided";

        const socialParts: string[] = [];
        if (social_media?.facebook) socialParts.push(`Facebook: ${social_media.facebook}`);
        if (social_media?.instagram) socialParts.push(`Instagram: ${social_media.instagram}`);
        if (social_media?.tiktok) socialParts.push(`TikTok: ${social_media.tiktok}`);
        const socialText = socialParts.length ? socialParts.join(", ") : "No social media provided";

        return [
            `Business: ${name} (ID: ${business_id})`,
            `Description: ${description}`,
            `Founded: ${founded_date}`,
            `Address: ${fullAddress}`,
            `Contact: email ${contact_details.email}, phone ${contact_details.phone_number}, website ${website}`,
            `Opening hours:`,
            `${hoursText}`,
            `Social media: ${socialText}`,
        ].join("\n");
    }
}
