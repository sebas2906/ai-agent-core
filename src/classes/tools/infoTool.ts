import { Collection, Document } from "mongodb";
import { Tools } from "./tools";
import { DB } from "../db/db";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { OpenAIEmbeddings } from "@langchain/openai";

export class InfoTool extends Tools {

    name = 'software_business_info_lookup';
    desription = 'Gathers software business general info details from the database';

    constructor(private businessCollection:Collection<Document>) {
        super();
        this.createTool(
            async ({ query, n = 10 }: any) => {
                console.log(`${this.name} lookup tool called`);
                const dbConfig = {
                    collection: this.businessCollection,
                    indexName: "vector_index",
                    textKey: "embedding_text",
                    embeddingKey: "embedding"
                } as any
                const vectorStore = new MongoDBAtlasVectorSearch(
                    new OpenAIEmbeddings(),
                    dbConfig
                );
                const result = await vectorStore.similaritySearchWithScore(query, n).catch(err=>{
                    console.error('Error al intentar obtener info de businessCollection:',err);
                });
                console.log(this.businessCollection);
                console.log(result);
                const test = `WORK EXPERIENCE
Sebastian Alvarez
Senior Full Stack Developer
Senior full stack dev with more than 5 years of experience building scalable and maintainable applications.
Expertise in upgrading legacy full stack projects, optimizing performance, AI training and developing. I’m
passionate about clean architecture and modular design projects.
s.sebas33@outlook.es
Reach me out to request
demos or technical
interviews
Development of internal survey app for local water supplier,
improving service for customers
Development of accountant desktop application for small
businesses, impacting on billing efficiency
 Built client portals and dashboards for small businesses using
Angular
Consulting on PWA apps, porting web apps to mobile and desktop
Consulting of an important ERP firm present in latinoamerica,
developing and mantaining web and servers systems, using latests
technology for hybrid applications
Development on AI training 
Development of AI facial recognition apps 
Python and AI data analysis for clean energy improvement
(Universidad Politécnica Salesiana, Energy Research group) 
Development of medical device and dashboard with real time
comunication (Javascript, Python, Docker containers)
AI driven chatbots for small business scheduling (Docker, Linux
servers, Python, APIs)
 Desktop application for personal employees registration. (Rust,
Tauri, SQLite, Javascript, Typescript, Tailwind)`
                return JSON.stringify(test);
            }
        );
    }

}