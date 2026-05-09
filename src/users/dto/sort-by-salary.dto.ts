import { IsIn, IsOptional } from 'class-validator';

export class SortBySalaryDto {
  @IsOptional()
  @IsIn(['asc', 'desc'])
  order: 'asc' | 'desc' = 'asc';
}