import BaseRepository from './BaseRepository.js';
import ContentTagAssignment from '../models/ContentTagAssignment.js';


class ContentTagAssignmentRepository extends BaseRepository {
  constructor() {
    super(ContentTagAssignment);
  }

  async assignTagToContent(contentId, tagId) {
    try {
      return await this.findOrCreate(
        { content_id: contentId, tag_id: tagId },
        { content_id: contentId, tag_id: tagId }
      );
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async removeTagFromContent(contentId, tagId) {
    try {
      return await this.delete({ content_id: contentId, tag_id: tagId });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getContentTags(contentId) {
    try {
      return await this.findAll({
        where: { content_id: contentId },
        include: [{ association: 'tag' }],
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentTagAssignmentRepository;