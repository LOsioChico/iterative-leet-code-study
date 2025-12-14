import { IsNumber, IsString, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSubmissionDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  problemId: number;

  @IsString()
  @IsNotEmpty()
  code: string;
}
