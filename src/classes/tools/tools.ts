import { DynamicStructuredTool, tool } from "@langchain/core/tools";
import { Collection } from "mongodb";
import { z } from "zod";
import { DB } from "../db/db";

export abstract class Tools {

    tool: DynamicStructuredTool;

    abstract name:string;
    abstract desription:string;

 //TODO: crear funcionalidad que permita cargar es esquema por separado
    createTool(_tool:any) {
        this.tool = tool(
            _tool,
            {
                name: this.name,
                description: this.desription,
                schema: z.object({
                    query: z.string().describe("The search query"),
                    n: z.number().optional().default(10).describe("Number of results to return")
                })
            }
        );
    }

}