import { Type } from 'class-transformer';
import {
  IsCurrency,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class ItemDto {
  @IsString()
  @IsNotEmpty()
  readonly sku: string;

  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  @Min(1)
  readonly qty: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  readonly unitPrice: number;
}
