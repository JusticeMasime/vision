import BaseRepository from './BaseRepository.js';
import ContentVersion from './../models/contentVersion.js';


class ContentVersionRepository extends BaseRepository {
  constructor() {
    super(ContentVersion);
  }

  async getVersionsForContent(contentId, options = {}) {
    try {
      return await this.findAll({
        where: { contentId: contentId },
        order: [['versionNumber', 'DESC']],
        ...options,
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getLatestVersion(contentId, options = {}) {
    try {
      return await this.findOne({
        contentId: contentId
      }, {
        order: [['versionNumber', 'DESC']],
        ...options,
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
}

export default ContentVersionRepository;