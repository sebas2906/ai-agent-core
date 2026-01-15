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
                return JSON.stringify(result);
            }
        );
    }

}