import eventCategoryRepository from "../repositories/eventCategoryRepository.js";


class EventCategoryService {
  async createCategory(categoryData) {
    return await eventCategoryRepository.create(categoryData);
  }

  async getAllCategories() {
    return await eventCategoryRepository.findAll();
  }

  async getCategoryById(id) {
    return await eventCategoryRepository.findById(id);
  }

  async updateCategory(id, categoryData) {
    return await eventCategoryRepository.update(id, categoryData);
  }

  async deleteCategory(id) {
    return await eventCategoryRepository.delete(id);
  }
}

export default new EventCategoryService();