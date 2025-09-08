import BaseRepository from './BaseRepository.js';
import ContentRating from '../models/ContentRating.js';


class ContentRatingRepository extends BaseRepository {
  constructor() {
    super(ContentRating);
  }

  async getAverageRating(contentId) {
    try {
      const result = await this.model.findOne({
        where: { contentId: contentId },
        attributes: [
          [this.model.sequelize.fn('AVG', this.model.sequelize.col('rating')), 'average'],
          [this.model.sequelize.fn('COUNT', this.model.sequelize.col('rating')), 'count'],
        ],
        raw: true,
      });

      return {
        average: parseFloat(result.average) || 0,
        count: parseInt(result.count) || 0,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getUserRating(contentId, userId) {
    try {
      return await this.findOne({
        contentId: contentId, 
        userId: userId
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateOrCreateRating(contentId, userId, rating) {
    try {
      const [record, created] = await this.findOrCreate(
        { contentId: contentId, userId: userId },
        { rating, contentId: contentId, userId: userId }
      );

      if (!created) {
        await record.update({ rating });
      }

      return record;
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentRatingRepository;