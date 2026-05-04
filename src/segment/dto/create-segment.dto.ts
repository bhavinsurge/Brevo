// src/segment/dto/create-segment.dto.ts
import { IsString, ValidateNested, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateSegmentUserDto } from './create-segment-user.dto';

export class CreateSegmentDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSegmentUserDto)
  users?: CreateSegmentUserDto[];
}
