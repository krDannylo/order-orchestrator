import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CustomerDto } from './customer.dto';
import { Type } from 'class-transformer';
import { ItemDto } from './item.dto';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  readonly orderId: string;

  @ValidateNested()
  @IsNotEmpty()
  @Type(() => CustomerDto)
  readonly customer: CustomerDto;

  @ValidateNested({ each: true })
  @IsNotEmpty()
  @IsArray()
  @ArrayNotEmpty()
  @Type(() => ItemDto)
  readonly items: ItemDto[];

  @IsString()
  readonly idempotencyKey: string;
}
