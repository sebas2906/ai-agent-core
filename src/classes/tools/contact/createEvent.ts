import { Tools } from "../tools";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { HttpService } from '@nestjs/axios';
import emailjs from '@emailjs/nodejs';

export class GetInContactTool extends Tools {

    name = 'get_in_contact_tool';
    desription = 'Sends a message to get in contact with a resume of the conversation, it has to include the basic information of the client inside the message to achieve the communication between the client and the owner (client email and brief resume)';

    constructor(private readonly http: HttpService) {
        super();
        this.createTool(
            async ({ email, message }: any) => {
                /*     const params = {
                        start,
                        eventType,
                        calendarID,
                        clientEmail
                    } */
                console.log('A message is sent: ', email, message);
                await emailjs.send('service_dfnddwr', 'template_v5ailec', {
                    from_name: 'Agent Core',
                    to_name: 'Sebas',
                    from_email: email,
                    to_email: email,
                    message: message
                }, {
                    publicKey:'vjIPgBByr9W6wZqjX',
                    privateKey:'QExyeQjnMT7TgAlC9_smd'
                }).then(()=>{
                    console.log('email sent succesfully')
                }).catch(err=>{
                    console.log(err)
                })
                /*  console.log(`${this.name} g calendar create event tool called with params: `,params);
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
                 console.log(resp?.data); */
                return 'message sent succesfully';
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
                    email: z.string().describe("The business default contact email"),
                    message: z.string().describe("A brief resume of the previous conversation with clients data fot gettin in contact later")
                })
            }
        );
    }

}