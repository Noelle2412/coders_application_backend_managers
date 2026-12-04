import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CHALLENGE_LEVELS, CodeDto, TestDto } from './create-challenge.dto.js';

/** Every field is optional: only the fields that are sent are updated. */
export class UpdateChallengeDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  category?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(CHALLENGE_LEVELS)
  level?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => CodeDto)
  code?: CodeDto;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TestDto)
  tests?: TestDto[];
}
