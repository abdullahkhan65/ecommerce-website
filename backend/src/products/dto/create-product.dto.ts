import { IsString, IsNotEmpty, IsNumber, IsArray, IsOptional, IsMongoId } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsMongoId()
  @IsNotEmpty()
  category: string;

  @IsArray()
  @IsOptional()
  images?: string[];

  @IsArray()
  @IsOptional()
  variants?: Array<{
    size: string;
    color: string;
    stock: number;
    sku: string;
  }>;

  @IsArray()
  @IsOptional()
  sizes?: string[];

  @IsArray()
  @IsOptional()
  colors?: string[];

  @IsNumber()
  @IsOptional()
  totalStock?: number;

  @IsArray()
  @IsOptional()
  tags?: string[];
}
