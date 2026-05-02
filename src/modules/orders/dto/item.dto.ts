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

  @IsString()
  @IsNotEmpty()
  @IsCurrency()
  readonly unitPrice: number;
}
