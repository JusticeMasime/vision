// src/modules/content/services/ContentTagService.js
import ContentTagRepository from './../repository/ContentTagRepository.js';
import ApiError from './../../../../errors/ApiError.js';

class ContentTagService {
  constructor() {
    this.repository = new ContentTagRepository();
  }

  async createTag(data) {
    const existing = await this.repository.findBySlug(data.slug);
    if (existing) {
      throw ApiError.badRequest('Tag with this slug already exists');
    }
    return this.repository.create(data);
  }

  async getTag(id) {
    const tag = await this.repository.findById(id);
    if (!tag) {
      throw ApiError.notFound('Tag not found');
    }
    return tag;
  }
}

export default ContentTagService;