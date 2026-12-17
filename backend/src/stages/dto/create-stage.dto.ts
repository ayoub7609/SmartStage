import { IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateStageDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titre: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  ville: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  entreprise?: string | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(24)
  dureeMois?: number | null;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string | null;
}
