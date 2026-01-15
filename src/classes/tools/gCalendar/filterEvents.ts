import { Tools } from "../tools";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from "rxjs";

export class GCalendarEventsTool extends Tools {

    name = 'google_calendar_events_tool';
    desription = 'Filter events of the business calendar and returns an array of google calendar events';

    constructor(private readonly http: HttpService) {
        super();
        this.createTool(
            async ({ from, to, calendarID, email }: any) => {
                const params = {
                    from,
                    to,
                    calendarID
                }
                console.log(`${this.name} g calendar filter events tool called with params: `, { ...params, email });
                const request = this.http.post('http://host.docker.internal:3002/calendar/filterEvents', params,
                    {
                        params: {
                            email
                        }
                    });
                const resp = await lastValueFrom(request).catch((err) => {
                    console.log('There was an error retriving filteres events: ', err.response.data);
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
                    from: z.string().describe("from date (ISO string Date GMT-5)"),
                    to: z.string().describe("to date (ISO string Date GMT-5)"),
                    calendarID: z.string().describe("CalendarID from a relevant subcalendar retriving from subcalendars"),
                    email: z.string().describe("The business default contact email")
                })
            }
        );
    }

}