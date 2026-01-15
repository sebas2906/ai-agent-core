import { Tools } from "../tools";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from "rxjs";

export class GCalendarSettingsTool extends Tools {

    name = 'google_calendar_settings_tool';
    desription = `Gathers settings information of the business calendar based on the contact email, the result example and explanations is as folows:
    {
        "id": 1,
        "openTime": "09:00,09:00,09:00,09:00,09:00,09:00,09:00", //each based from 0 to 6 (sunday to saturday)
        "closeTime": "20:00,20:00,20:00,20:00,20:00,20:00,20:00", //each based from 0 to 6 (sunday to saturday)
        "eventTypes": "corte hombre-1-corte para hombre normal, corte mujer-2-corte mujer normal, tintura-3-tintura par mujer normal", //eventType-duration-description,eventType-duration-description,... duration is in hours
        "workingDays": "1,2,3,4,5,6",//list of working days (from 0 to 6 (sunday to saturday))
        "status": "available",
        "email": "s.sebas33@gmail.com"//business email
    }`;

    constructor(private readonly http: HttpService) {
        super();
        this.createTool(
            async ({ email }: any) => {
                console.log(`${this.name} g calendar settings tool called wit params: `,email);
                const request = this.http.get('http://host.docker.internal:3002/calendar/settings', {
                    params: { email }
                });
                const resp = await lastValueFrom(request).catch((err) => {
                    console.log('There was an error retriving settings info: ', err.response.data);
                    return err.response;
                });
                console.log(resp?.data);
                return JSON.stringify(resp?.data);
            }
        );
    }

    override createTool(_tool: any) {
        this.tool = tool(
            _tool,
            {
                name: this.name,
                description: this.desription,
                schema: z.object({
                    email: z.string().describe("The business default contact email")
                })
            }
        );
    }

}