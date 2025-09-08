import BaseRepository from './BaseRepository.js';
import ContentTag from '../models/ContentTag.js';


class ContentTagRepository extends BaseRepository {
  constructor() {
    super(ContentTag);
  }

  async findBySlug(slug, options = {}) {
    try {
      return await this.findOne({ slug }, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getPopularTags(limit = 10) {
    try {
      const { sequelize } = this.model;
      return await this.model.findAll({
        attributes: [
          'id',
          'name',
          'slug',
          [sequelize.fn('COUNT', sequelize.col('contents.id')), 'content_count'],
        ],
        include: [{
          association: 'contents',
          attributes: [],
          required: true,
        }],
        group: ['ContentTag.id'],
        order: [[sequelize.literal('content_count'), 'DESC']],
        limit,
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentTagRepository;