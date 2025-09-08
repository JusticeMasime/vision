// services/ContentTaxonomyService.js

import ContentCategoryAssignmentRepository from "../repository/ContentCategoryAssignmentRepository.js";
import ContentCategoryRepository from "../repository/ContentCategoryRepository.js";
import ContentTagAssignmentRepository from "../repository/ContentTagAssignmentRepository.js";
import ContentTagRepository from "../repository/ContentTagRepository.js";


class ContentTaxonomyService {
  constructor(contentCoreService) {
    this.coreService = contentCoreService;
    this.categoryRepo = new ContentCategoryRepository();
    this.tagRepo = new ContentTagRepository();
    this.categoryAssignmentRepo = new ContentCategoryAssignmentRepository();
    this.tagAssignmentRepo = new ContentTagAssignmentRepository();
  }

  async createCategoryWithContent(categoryData, contentData, authorId) {
    const category = await this.categoryRepo.create(categoryData);
    const content = await this.coreService.createContent({
      ...contentData,
      type: 'category_page'
    }, authorId);
    
    await this.categoryAssignmentRepo.assignCategoryToContent(content.id, category.id);
    return { category, content };
  }

  async getContentByCategory(categoryId) {
    const assignments = await this.categoryAssignmentRepo.findAll({
      where: { category_id: categoryId },
      include: [{ association: 'content' }]
    });
    return assignments.map(a => a.content);
  }

  // In ContentTaxonomyService.js
async updateContentCategories(contentId, categoryIds) {
  const transaction = await sequelize.transaction();
  
  try {
    // 1. Remove existing assignments
    await this.categoryAssignmentRepo.delete(
      { content_id: contentId },
      { transaction }
    );

    // 2. Add new assignments
    await Promise.all(
      categoryIds.map(categoryId => 
        this.categoryAssignmentRepo.create(
          { content_id: contentId, category_id: categoryId },
          { transaction }
        )
      )
    );

    // 3. Update content timestamp
    await this.coreService.contentRepo.update(
      contentId,
      { updated_at: new Date() },
      { transaction }
    );

    await transaction.commit();
    return true;

  } catch (error) {
    await transaction.rollback();
    throw new Error(`Category update failed: ${error.message}`);
  }
}

  // ... other taxonomy methods
}

export default ContentTaxonomyService;