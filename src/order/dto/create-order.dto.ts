import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  userId: number;

  @IsOptional()
  @IsInt()
  approvedById?: number;

  @IsString()
  name: string;

  @IsString()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  address: string;

  @IsString()
  status: string;

  @IsString()
  paymentMethod: string;

  @IsInt()
  total: number;
}
