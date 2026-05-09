import { IsString, IsNotEmpty } from 'class-validator';

export class FilterByCityDto {
  @IsString()
  @IsNotEmpty()
  city: string;
}