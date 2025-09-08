import BaseRepository from './BaseRepository.js';
import ContentComment from '../models/ContentComment.js';

class ContentCommentRepository extends BaseRepository {
  constructor() {
    super(ContentComment);
  }

  async getCommentsForContent(contentId, options = {}) {
    try {
      const comments = await this.findAll({
        where: { contentId: contentId, parentId: null },
        order: [['createdAt', 'DESC']],
        ...options,
      });

      // Manually add author information
      return comments.map(comment => ({
        ...comment.toJSON(),
        author: {
          id: comment.authorId || '1bee1780-1ee4-4715-bd26-8817a202b343',
          name: 'Anonymous',
          avatar: null
        },
        replies: comment.replies ? comment.replies.map(reply => ({
          ...reply.toJSON(),
          author: {
            id: reply.authorId || '1bee1780-1ee4-4715-bd26-8817a202b343',
            name: 'Anonymous',
            avatar: null
          }
        })) : []
      }));
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getCommentWithReplies(commentId, options = {}) {
    try {
      const comment = await this.findById(commentId, options);
      
      return {
        ...comment.toJSON(),
        author: {
          id: comment.authorId || '1bee1780-1ee4-4715-bd26-8817a202b343',
          name: 'Anonymous',
          avatar: null
        },
        replies: comment.replies ? comment.replies.map(reply => ({
          ...reply.toJSON(),
          author: {
            id: reply.authorId || '1bee1780-1ee4-4715-bd26-8817a202b343',
            name: 'Anonymous',
            avatar: null
          }
        })) : []
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentCommentRepository;