import { IsString, ValidateNested, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateListUserDto } from './create-list-user.dto';

export class CreateListDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateListUserDto)
  users?: CreateListUserDto[];
}
