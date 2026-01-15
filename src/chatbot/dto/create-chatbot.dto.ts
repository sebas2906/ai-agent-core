import { IsOptional, IsString } from "class-validator";

export class CreateChatbotDto {
    @IsString()
    query:string;
    @IsOptional()
    @IsString()
    id?:string
    @IsOptional()
    "g-recaptcha-response"?:string

}
