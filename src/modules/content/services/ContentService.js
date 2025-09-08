class ContentService {
  constructor({
    coreService,
    taxonomyService,
    engagementService
  }) {
    if (!coreService || !taxonomyService || !engagementService) {
      throw new Error('All dependencies must be provided');
    }

    this.coreService = coreService;
    this.taxonomyService = taxonomyService;
    this.engagementService = engagementService;
  }

  async getContentFullView(contentId) {
    try {
      return await this.engagementService.getContentWithEngagement(contentId);
    } catch (error) {
      throw new Error(`Failed to get full content view: ${error.message}`);
    }
  }

  async createContentWithTaxonomy(contentData, taxonomyData, authorId) {
    try {
      // Create core content
      const content = await this.coreService.createContentWithDependencies(
        contentData, 
        authorId
      );

      // Handle taxonomy associations
      if (taxonomyData?.categories) {
        await Promise.all(
          taxonomyData.categories.map(categoryId =>
            this.taxonomyService.assignCategoryToContent(content.id, categoryId)
          )
        );
      }

      if (taxonomyData?.tags) {
        await Promise.all(
          taxonomyData.tags.map(tagId =>
            this.taxonomyService.assignTagToContent(content.id, tagId)
          )
        );
      }

      return this.getContentFullView(content.id);
    } catch (error) {
      throw new Error(`Content creation failed: ${error.message}`);
    }
  }
}

export default ContentService;