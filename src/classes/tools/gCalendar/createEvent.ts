import { Tools } from "../tools";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from "rxjs";

export class GCalendarCreateEventTool extends Tools {

    name = 'google_calendar_create_event_tool';
    desription = 'Creates a google calendar event and a reminder to the client';

    constructor(private readonly http: HttpService) {
        super();
        this.createTool(
            async ({ start, eventType, calendarID, clientEmail, email }: any) => {
                const params = {
                    start,
                    eventType,
                    calendarID,
                    clientEmail
                }
                console.log(`${this.name} g calendar create event tool called with params: `,params);
                const request = this.http.post('http://host.docker.internal:3002/calendar/createEvent', params,
                    {
                        params: {
                            email
                        }
                    });
                const resp = await lastValueFrom(request).catch((err) => {
                    console.log('There was an error creating an event: ', err.response.data);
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
                    start: z.string().describe("from date (ISO string Date GMT-5)"),
                    eventType: z.string().describe("eventType from settings"),
                    calendarID: z.string().describe("CalendarID from a relevant subcalendar, the calendar id must match the eventType description"),
                    clientEmail: z.string().describe("an email requested to the client for sending a reminder"),
                    email: z.string().describe("The business default contact email")
                })
            }
        );
    }

}