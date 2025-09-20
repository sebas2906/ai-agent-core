import { IsEmail, IsNotEmpty, IsString, IsUrl } from "class-validator";

export class CreateBusinessDto {
    @IsNotEmpty()
    name:string;
    @IsString()
    description:string;
    @IsUrl()
    webUrl:string;
    @IsEmail()
    email:string;
}
