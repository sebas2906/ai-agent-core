import { Type } from 'class-transformer';
import {
	IsArray,
	IsBoolean,
	IsEmail,
	IsEnum,
	IsOptional,
	IsString,
	IsUrl,
	Matches,
	ValidateNested,
} from 'class-validator';

export enum DayOfWeek {
	Monday = 'Monday',
	Tuesday = 'Tuesday',
	Wednesday = 'Wednesday',
	Thursday = 'Thursday',
	Friday = 'Friday',
	Saturday = 'Saturday',
	Sunday = 'Sunday',
}

export class AddressDto {
	@IsString()
	street: string;

	@IsString()
	city: string;

	@IsString()
	state: string;

	@IsString()
	postal_code: string;

	@IsString()
	country: string;
}

export class ContactDetailsDto {
	@IsEmail()
	email: string;

	@IsString()
	phone_number: string;

	@IsOptional()
	@IsUrl()
	website?: string;
}

export class OpeningHourDto {
	@IsEnum(DayOfWeek)
	day: DayOfWeek;

	// HH:mm (24h)
	@Matches(/^\d{2}:\d{2}$/)
	open_time: string;

	// HH:mm (24h)
	@Matches(/^\d{2}:\d{2}$/)
	close_time: string;

	@IsBoolean()
	is_closed: boolean = false;
}

export class SocialMediaDto {
	@IsOptional()
	@IsUrl()
	facebook?: string;

	@IsOptional()
	@IsUrl()
	instagram?: string;

	@IsOptional()
	@IsUrl()
	tiktok?: string;
}

export class CreateBusinessDto {
	@IsString()
	business_id: string;

	@IsString()
	name: string;

	@IsString()
	description: string;

	// Consider ISO date string (YYYY-MM-DD or full ISO 8601)
	@IsString()
	founded_date: string;

	@ValidateNested()
	@Type(() => AddressDto)
	address: AddressDto;

	@ValidateNested()
	@Type(() => ContactDetailsDto)
	contact_details: ContactDetailsDto;

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => OpeningHourDto)
	opening_hours: OpeningHourDto[];

	@ValidateNested()
	@Type(() => SocialMediaDto)
	social_media: SocialMediaDto;
}
