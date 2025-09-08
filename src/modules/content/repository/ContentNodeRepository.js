// repositories/ContentNodeRepository.js
import BaseRepository from './BaseRepository.js';
import ContentNode from '../models/ContentNode.js';

class ContentNodeRepository extends BaseRepository {
  constructor() {
    super(ContentNode);
  }

    // Add this method
  async findById(id, options = {}) {
    return this.model.findByPk(id, options);
  }

  // Add this method for comment counting
  async increment(field, options) {
    return this.model.increment(field, options);
  }

  // Custom methods specific to ContentNode
  async findBySlug(slug, options = {}) {
    try {
      return await this.findOne({ slug }, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getPublishedContent(options = {}) {
    try {
      return await this.findAll({
        where: { status: 'published' },
        ...options,
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async incrementViewCount(id) {
    try {
      const content = await this.findById(id);
      if (!content) {
        throw new Error('Content not found');
      }
      return await content.increment('view_count');
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getWithCategoriesAndTags(id) {
    try {
      return await this.findById(id, {
        include: [
          { association: 'categories' },
          { association: 'tags' },
        ],
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentNodeRepository;