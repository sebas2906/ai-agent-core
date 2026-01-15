import { Tools } from "../tools";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from "rxjs";

export class GCalendarSubCalendarTool extends Tools {

    name = 'google_calendar_subcalendars_tool';
    desription = 'Gathers subcalendars information of the business calendar based on the contact email';

    constructor(private readonly http: HttpService) {
        super();
        this.createTool(
            async ({ email }: any) => {
                console.log(`${this.name} g calendar subcalendars tool called with params: `,email);
                const request = this.http.get('http://host.docker.internal:3002/calendar/subcalendars', {
                    params: { email }
                });
                const resp = await lastValueFrom(request).catch((err) => {
                    console.log('There was an error retriving subcalendars info: ', err.response.data);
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