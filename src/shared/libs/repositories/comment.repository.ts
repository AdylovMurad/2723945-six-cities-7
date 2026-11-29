import { Model } from 'mongoose';
import { injectable } from 'inversify';

import { CommentEntity, CommentModel } from '../models/index.js';
import { MongoRepository } from './mongo.repository.js';

@injectable()
export class CommentRepository extends MongoRepository<CommentEntity> {
  constructor() {
    super(CommentModel as unknown as Model<CommentEntity>);
  }

  public async findByOfferId(offerId: string): Promise<CommentEntity[]> {
    return this.model
      .find({ offer: offerId })
      .sort({ createdAt: -1 })
      .limit(50)
      .exec() as Promise<CommentEntity[]>;
  }

  public async deleteByOfferId(offerId: string): Promise<void> {
    await this.model.deleteMany({ offer: offerId }).exec();
  }
}
