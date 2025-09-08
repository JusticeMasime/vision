import  sequelize  from "./../../../../bootstrap/db.connection.js"; // Add this import
import { ContentCommentRepository, ContentRatingRepository } from "../repository/index.js";

class ContentEngagementService {
  constructor({ 
    coreService,
    commentRepository = new ContentCommentRepository(),
    ratingRepository = new ContentRatingRepository()
  }) {
    if (!coreService) {
      throw new Error("coreService is required");
    }
    if (!commentRepository) {
      throw new Error("commentRepository is required");
    }
    if (!ratingRepository) {
      throw new Error("ratingRepository is required");
    }
    
    this.coreService = coreService;
    this.commentRepo = commentRepository;
    this.ratingRepo = ratingRepository;
  }

  async getContentWithEngagement(contentId) {
    try {
      const [content, comments, ratingStats] = await Promise.all([
        this.coreService.getContentById(contentId),
        this.commentRepo.getCommentsForContent(contentId),
        this.ratingRepo.getAverageRating(contentId)
      ]);
      
      if (!content) {
        throw new Error('Content not found');
      }

      return {
        ...(content.toJSON ? content.toJSON() : content),
        comments: comments || [],
        ratingStats: ratingStats || { average: 0, count: 0 }
      };
    } catch (error) {
      throw new Error(`Failed to get content engagement: ${error.message}`);
    }
  }

  async addCommentWithNotifications(contentId, userId, commentData) {
    const transaction = await sequelize.transaction();
    
    try {
      // 1. Create comment
      const comment = await this.commentRepo.create({
        contentId: contentId,
        authorId: userId,
        ...commentData
      }, { transaction });

      // 2. Update comment count
      await this.coreService.incrementCommentCount(contentId, transaction);

      await transaction.commit();
      return comment;

    } catch (error) {
      await transaction.rollback();
      throw new Error(`Comment creation failed: ${error.message}`);
    }
  }
}

export default ContentEngagementService;