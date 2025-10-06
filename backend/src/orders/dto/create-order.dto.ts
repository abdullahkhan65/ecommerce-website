import { IsArray, IsNotEmpty, IsNumber, IsObject, IsOptional, IsMongoId } from 'class-validator';

export class CreateOrderDto {
  @IsMongoId()
  @IsOptional()
  user?: string;

  @IsArray()
  @IsNotEmpty()
  items: Array<{
    product: string;
    productName: string;
    productImage: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }>;

  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @IsObject()
  @IsNotEmpty()
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };

  @IsOptional()
  paymentIntentId?: string;
}
