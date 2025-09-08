import { coreService, engagementService } from "./../../../services/index.js";
import { 
  validateCreateContent,
  validateUpdateContent,
  validateCategory,
  validateComment,
  validateRating 
} from '../../validators/contentValidators.js';
import ApiError from "../../../../../../errors/ApiError.js";

class ContentController {
  constructor() {
    this.coreService = coreService;
    this.engagementService = engagementService;
  }

  // ================ CONTENT OPERATIONS ================
  
  async createContent(req, res, next) {
    try {
      // Validate input
      const { error, value } = validateCreateContent(req.body);
      if (error) throw ApiError.badRequest('Validation Error', error.details);

      // Default user ID if req.user is undefined
      const userId = req.user?.id || '1bee1780-1ee4-4715-bd26-8817a202b343';
      
      // Create content
      const content = await this.coreService.createContentWithDependencies(
        value, 
        userId
      );
      
      // Get content with engagement data
      const contentWithEngagement = await this.engagementService.getContentWithEngagement(content.id);
      
      res.status(201).json({
        success: true,
        data: contentWithEngagement
      });
    } catch (err) {
      next(err);
    }
  }

  async getContent(req, res, next) {
    try {
      const content = await this.engagementService.getContentWithEngagement(req.params.id);
      if (!content) {
        throw ApiError.notFound('Content not found');
      }
      
      res.json({
        success: true,
        data: content
      });
    } catch (err) {
      next(err);
    }
  }

  async updateContent(req, res, next) {
  try {
    const { error, value } = validateUpdateContent(req.body);
    if (error) throw ApiError.badRequest('Validation Error', error.details);

    // Use a default user ID if req.user is undefined
    const userId = req.user?.id || '1bee1780-1ee4-4715-bd26-8817a202b343';

    // Update content
    const content = await this.coreService.updateContent(req.params.id, value, userId);

    if (!content) {
      throw ApiError.notFound(`Content with ID ${req.params.id} not found`);
    }

    // Get updated content with engagement data
    const contentWithEngagement = await this.engagementService.getContentWithEngagement(content.id);

    res.json({
      success: true,
      data: contentWithEngagement
    });
  } catch (err) {
    next(err);
  }
}

  async deleteContent(req, res, next) {
    try {
      await this.coreService.deleteContentWithDependencies(req.params.id);
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }

  async listContents(req, res, next) {
    try {
      const { page = 1, limit = 50, status, category, tag } = req.query;
      
      // This would need to be implemented in your core service
      const result = await this.coreService.listContents({
        page: parseInt(page),
        limit: parseInt(limit),
        status,
        category,
        tag
      });
      
      res.json({
        success: true,
        ...result
      });
    } catch (err) {
      next(err);
    }
  }

  // ================ CATEGORY OPERATIONS ================
  
  async createCategory(req, res, next) {
    try {
      const { error, value } = validateCategory(req.body);
      if (error) throw ApiError.badRequest('Validation Error', error.details);
      
      // This would need to be implemented in your core service
      const category = await this.coreService.createCategory(value);
      
      res.status(201).json({
        success: true,
        data: category
      });
    } catch (err) {
      next(err);
    }
  }

  // ================ COMMENT OPERATIONS ================
  
  async addComment(req, res, next) {
    try {
      const { error, value } = validateComment(req.body);
      if (error) throw ApiError.badRequest('Validation Error', error.details);
      
      const comment = await this.engagementService.addCommentWithNotifications(
        req.params.contentId,
        req.user.id,
        value
      );
      
      res.status(201).json({
        success: true,
        data: comment
      });
    } catch (err) {
      next(err);
    }
  }

  // ================ RATING OPERATIONS ================
  
  async rateContent(req, res, next) {
    try {
      const { error, value } = validateRating(req.body);
      if (error) throw ApiError.badRequest('Validation Error', error.details);
      
      // This would need to be implemented in your engagement service
      const rating = await this.engagementService.rateContent(
        req.params.contentId,
        req.user.id,
        value.rating
      );
      
      res.json({
        success: true,
        data: rating
      });
    } catch (err) {
      next(err);
    }
  }
}

export default ContentController;