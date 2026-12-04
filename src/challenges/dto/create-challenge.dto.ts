import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

export const CHALLENGE_LEVELS = ['Easy', 'Moderate', 'Hard'] as const;

export class CodeTextDto {
  @IsIn(['py', 'js'])
  language: string;

  @IsString()
  @IsNotEmpty()
  text: string;
}

export class CodeInputDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;
}

export class CodeDto {
  @IsString()
  @IsNotEmpty()
  function_name: string;

  // exactly one entry for py and one for js (also enforced by the schema)
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @ValidateNested({ each: true })
  @Type(() => CodeTextDto)
  code_text: CodeTextDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CodeInputDto)
  inputs: CodeInputDto[];
}

export class TestInputDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsDefined()
  value: unknown;
}

export class TestDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  weight?: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TestInputDto)
  inputs: TestInputDto[];

  @IsDefined()
  output: unknown;
}

/**
 * Mirrors the Challenge schema. The validation pipe runs with `whitelist: true`,
 * so every field that is not declared here is silently dropped before it
 * reaches the service.
 */
export class CreateChallengeDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn(CHALLENGE_LEVELS)
  level: string;

  @ValidateNested()
  @Type(() => CodeDto)
  @IsDefined()
  code: CodeDto;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => TestDto)
  tests: TestDto[];
}
