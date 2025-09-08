// repositories/ContentCategoryRepository.js

import BaseRepository from './BaseRepository.js';
import ContentCategory from '../models/ContentCategory.js';


class ContentCategoryRepository extends BaseRepository {
  constructor() {
    super(ContentCategory);
  }

  // Custom methods specific to ContentCategory
  async findBySlug(slug, options = {}) {
    try {
      return await this.findOne({ slug }, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getWithContents(id) {
    try {
      return await this.findById(id, {
        include: [
          { association: 'contents' },
        ],
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getHierarchy() {
    try {
      const categories = await this.findAll({
        include: [
          {
            association: 'children',
            required: false,
          },
        ],
        where: { parent_id: null },
      });
      return categories;
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentCategoryRepository;