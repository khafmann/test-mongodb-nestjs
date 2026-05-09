import { Type } from 'class-transformer';
import { IsNumber, Min } from 'class-validator';

export class FilterBySalaryDto {
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  salary: number;
}