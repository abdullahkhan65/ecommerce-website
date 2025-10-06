import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<ProductDocument> {
    const product = new this.productModel(createProductDto);
    return product.save();
  }

  async findAll(query: any = {}): Promise<ProductDocument[]> {
    const {
      category,
      minPrice,
      maxPrice,
      sizes,
      colors,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 20,
    } = query;

    const filter: any = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (sizes) {
      filter.sizes = { $in: Array.isArray(sizes) ? sizes : [sizes] };
    }

    if (colors) {
      filter.colors = { $in: Array.isArray(colors) ? colors : [colors] };
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    return this.productModel
      .find(filter)
      .populate('category')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .exec();
  }

  async findOne(id: string): Promise<ProductDocument> {
    const product = await this.productModel
      .findById(id)
      .populate('category')
      .exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<ProductDocument> {
    const product = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .populate('category')
      .exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async remove(id: string): Promise<void> {
    const result = await this.productModel.findByIdAndDelete(id);

    if (!result) {
      throw new NotFoundException('Product not found');
    }
  }

  async search(searchTerm: string): Promise<ProductDocument[]> {
    return this.productModel
      .find({
        $or: [
          { name: { $regex: searchTerm, $options: 'i' } },
          { description: { $regex: searchTerm, $options: 'i' } },
          { tags: { $regex: searchTerm, $options: 'i' } },
        ],
        isActive: true,
      })
      .populate('category')
      .limit(10)
      .exec();
  }

  async updateRating(productId: string, rating: number): Promise<void> {
    const product = await this.findOne(productId);
    const totalRating = product.averageRating * product.reviewCount;
    product.reviewCount += 1;
    product.averageRating = (totalRating + rating) / product.reviewCount;
    await product.save();
  }
}
