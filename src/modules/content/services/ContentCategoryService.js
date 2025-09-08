// src/modules/content/services/ContentCategoryService.js
import ContentCategoryRepository from './../repository/ContentCategoryRepository.js';
import ApiError from './../../../../errors/ApiError.js';

class ContentCategoryService {
  constructor() {
    this.repository = new ContentCategoryRepository();
  }

  async createCategory(data) {
    const existing = await this.repository.findBySlug(data.slug);
    if (existing) {
      throw ApiError.badRequest('Category with this slug already exists');
    }
    return this.repository.create(data);
  }

  async getCategory(id) {
    const category = await this.repository.findById(id);
    if (!category) {
      throw ApiError.notFound('Category not found');
    }
    return category;
  }

  async getCategoryHierarchy() {
    return this.repository.getHierarchy();
  }
}

export default ContentCategoryService;