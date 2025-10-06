import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review, ReviewDocument } from './schemas/review.schema';
import { CreateReviewDto } from './dto/create-review.dto';
import { ProductsService } from '../products/products.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<ReviewDocument>,
    private productsService: ProductsService,
  ) {}

  async create(
    userId: string,
    createReviewDto: CreateReviewDto,
  ): Promise<ReviewDocument> {
    const review = new this.reviewModel({
      ...createReviewDto,
      user: userId,
    });

    const savedReview = await review.save();

    // Update product rating
    await this.productsService.updateRating(
      createReviewDto.product,
      createReviewDto.rating,
    );

    return savedReview;
  }

  async findByProduct(productId: string): Promise<ReviewDocument[]> {
    return this.reviewModel
      .find({ product: productId })
      .populate('user', 'firstName lastName')
      .sort('-createdAt')
      .exec();
  }

  async findByUser(userId: string): Promise<ReviewDocument[]> {
    return this.reviewModel
      .find({ user: userId })
      .populate('product', 'name images')
      .sort('-createdAt')
      .exec();
  }

  async remove(id: string, userId: string): Promise<void> {
    const review = await this.reviewModel.findOne({ _id: id, user: userId });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    await review.deleteOne();
  }
}
