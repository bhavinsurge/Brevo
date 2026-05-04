import {
  IsEnum,
  IsString,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { CampaignType } from '@prisma/client';
import { Type } from 'class-transformer';
import { CreateListUserDto } from 'src/list/dto/create-list-user.dto';

export class CreateCampaignDto {
  @IsEnum(CampaignType)
  campaignType: CampaignType;

  @IsString()
  name: string;

  @IsString()
  fromEmail: string;

  @IsString()
  fromCompanyName: string;

  @IsString()
  sendTo: string;

  @IsBoolean()
  @IsOptional()
  unengaged?: boolean;

  @IsString()
  subjectLine: string;

  @IsString()
  previewText: string;

  @IsString()
  bodyHtml: string;

  @IsString()
  @IsOptional()
  bodyText?: string;

  @IsBoolean()
  @IsOptional()
  Personalization?: boolean;

  @IsString()
  @IsOptional()
  PersonalizeSendTo?: string;

  @IsBoolean()
  @IsOptional()
  replayTo?: boolean;

  @IsString()
  @IsOptional()
  replayToAddress?: string;

  @IsBoolean()
  @IsOptional()
  analyticsTracking?: boolean;

  @IsString()
  @IsOptional()
  customizeUTM?: string;

  @IsBoolean()
  @IsOptional()
  activateUTMID?: boolean;

  @IsBoolean()
  @IsOptional()
  ignoreList?: boolean;

  @IsBoolean()
  @IsOptional()
  addAttachment?: boolean;

  @IsOptional()
  addAttachmentType?: string; // or string if you want base64

  @IsBoolean()
  @IsOptional()
  tag?: boolean;

  @IsString()
  @IsOptional()
  tagName?: string;

  @IsBoolean()
  @IsOptional()
  setExpirationDate?: boolean;

  @IsString()
  @IsOptional()
  expirationDate?: string;
}

export class CreateListDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateListUserDto)
  users?: CreateListUserDto[];
}
