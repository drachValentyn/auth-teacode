import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { CreateReviewDto } from "./dto/create-review.dto";
import { ReviewEntity } from "./entity/review.entity";

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(ReviewEntity)
    private readonly reviewRepository: Repository<ReviewEntity>,
  ) {}

  create(review: CreateReviewDto): Promise<ReviewEntity> {
    const newReview = this.reviewRepository.create(review);

    return this.reviewRepository.save(newReview);
  }
}
