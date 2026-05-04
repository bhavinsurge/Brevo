import { IsInt, IsString, IsArray, IsOptional } from 'class-validator';

export class CreateListUserDto {
  @IsInt()
  CONTACT_ID: number;

  @IsString()
  EMAIL: string;

  @IsString()
  FIRSTNAME: string;

  @IsString()
  LASTNAME: string;

  @IsInt()
  SMS: number;

  @IsInt()
  LANDLINE_NUMBER: number;

  @IsInt()
  WHATSAPP: number;

  @IsArray()
  @IsString({ each: true })
  INTERESTS: string[];
}
