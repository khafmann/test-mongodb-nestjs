import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class FilterByAgeDto {
  @Type(() => Number)
  @IsInt()
  @Min(0)
  age: number;
}