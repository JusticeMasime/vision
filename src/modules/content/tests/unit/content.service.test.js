const ContentService = require('../../services/content.service');

describe('ContentService', () => {
  let contentService;

  beforeEach(() => {
    contentService = new ContentService();
  });

  describe('getAllContent', () => {
    test('should return content with pagination', async () => {
      const result = await contentService.getAllContent({}, { page: 1, limit: 10 });
      
      expect(result).toHaveProperty('content');
      expect(result).toHaveProperty('total');
      expect(Array.isArray(result.content)).toBe(true);
      expect(typeof result.total).toBe('number');
    });

    test('should filter content by status', async () => {
      const result = await contentService.getAllContent({ status: 'published' }, { page: 1, limit: 10 });
      
      result.content.forEach(content => {
        expect(content.status).toBe('published');
      });
    });

    test('should filter content by type', async () => {
      const result = await contentService.getAllContent({ type: 'article' }, { page: 1, limit: 10 });
      
      result.content.forEach(content => {
        expect(content.type).toBe('article');
      });
    });
  });

  describe('getContentById', () => {
    test('should return content when found', async () => {
      // First get all content to get a valid ID
      const allContent = await contentService.getAllContent();
      if (allContent.content.length > 0) {
        const contentId = allContent.content[0].id;
        const content = await contentService.getContentById(contentId);
        
        expect(content).toBeTruthy();
        expect(content.id).toBe(contentId);
      }
    });

    test('should return null when content not found', async () => {
      const content = await contentService.getContentById('non-existent-id');
      expect(content).toBeNull();
    });
  });

  describe('createContent', () => {
    test('should create new content', async () => {
      const contentData = {
        type: 'article',
        title: 'Test Article',
        excerpt: 'Test excerpt',
        body: 'Test body content',
        status: 'draft'
      };

      const content = await contentService.createContent(contentData);
      
      expect(content).toBeTruthy();
      expect(content.id).toBeDefined();
      expect(content.title).toBe(contentData.title);
      expect(content.slug).toBeDefined();
    });
  });

  describe('updateContent', () => {
    test('should update existing content', async () => {
      // First create content
      const contentData = {
        type: 'article',
        title: 'Original Title',
        body: 'Original body'
      };
      const createdContent = await contentService.createContent(contentData);

      // Then update it
      const updateData = {
        title: 'Updated Title'
      };
      const updatedContent = await contentService.updateContent(createdContent.id, updateData);

      expect(updatedContent).toBeTruthy();
      expect(updatedContent.title).toBe('Updated Title');
      expect(updatedContent.body).toBe('Original body');
    });
  });

  describe('deleteContent', () => {
    test('should delete existing content', async () => {
      // First create content
      const contentData = {
        type: 'article',
        title: 'Content to Delete',
        body: 'This will be deleted'
      };
      const createdContent = await contentService.createContent(contentData);

      // Then delete it
      const deleted = await contentService.deleteContent(createdContent.id);
      expect(deleted).toBe(true);

      // Verify it's gone
      const content = await contentService.getContentById(createdContent.id);
      expect(content).toBeNull();
    });
  });

  describe('publishContent', () => {
    test('should publish draft content', async () => {
      // First create draft content
      const contentData = {
        type: 'article',
        title: 'Draft Article',
        body: 'Draft content',
        status: 'draft'
      };
      const createdContent = await contentService.createContent(contentData);

      // Then publish it
      const publishedContent = await contentService.publishContent(createdContent.id);

      expect(publishedContent).toBeTruthy();
      expect(publishedContent.status).toBe('published');
      expect(publishedContent.published_at).toBeDefined();
    });
  });

  describe('unpublishContent', () => {
    test('should unpublish published content', async () => {
      // First create and publish content
      const contentData = {
        type: 'article',
        title: 'Published Article',
        body: 'Published content',
        status: 'draft'
      };
      const createdContent = await contentService.createContent(contentData);
      const publishedContent = await contentService.publishContent(createdContent.id);

      // Then unpublish it
      const unpublishedContent = await contentService.unpublishContent(publishedContent.id);

      expect(unpublishedContent).toBeTruthy();
      expect(unpublishedContent.status).toBe('draft');
      expect(unpublishedContent.published_at).toBeNull();
    });
  });
});
