import BaseRepository from './BaseRepository.js';
import ContentCategoryAssignment from './ContentRatingRepository.js';

class ContentCategoryAssignmentRepository extends BaseRepository {
  constructor() {
    super(ContentCategoryAssignment);
  }

  async assignCategoryToContent(contentId, categoryId) {
    try {
      return await this.findOrCreate(
        { content_id: contentId, category_id: categoryId },
        { content_id: contentId, category_id: categoryId }
      );
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async removeCategoryFromContent(contentId, categoryId) {
    try {
      return await this.delete({ content_id: contentId, category_id: categoryId });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getContentCategories(contentId) {
    try {
      return await this.findAll({
        where: { content_id: contentId },
        include: [{ association: 'category' }],
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentCategoryAssignmentRepository;