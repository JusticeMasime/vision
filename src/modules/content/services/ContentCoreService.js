// services/ContentCoreService.js

import sequelize from "../../../../bootstrap/db.connection.js";
import ContentNodeRepository from "../repository/ContentNodeRepository.js";
import ContentVersionRepository from "../repository/ContentVersionRepository.js";

class ContentCoreService {
  constructor() {
    this.contentRepo = new ContentNodeRepository();
    this.versionRepo = new ContentVersionRepository();
  }


    async getContentById(id) {
    const content = await this.contentRepo.findById(id);
    if (!content) {
      throw new Error('Content not found');
    }
    return content;
  }

  // Add this method for comment counting
  async incrementCommentCount(contentId, transaction = null) {
    return this.contentRepo.increment(
      'comment_count',
      { where: { id: contentId }, transaction }
    );
  }

  // Create content along with initial version in a single transaction
  async createContentWithDependencies(contentData, authorId) {
    const transaction = await sequelize.transaction();

    try {
      // 1. Create main content
      const content = await this.contentRepo.create(
        {
          ...contentData,
          authorId: authorId, // optional: match your model or column
        },
        { transaction }
      );

      // 2. Create initial version
      await this.versionRepo.create(
        {
          contentId: content.id, // must match ContentVersion model property
          versionNumber: 1,
          changeLog: "Initial version",
          contentData: contentData, // store JSON of content
        },
        { transaction }
      );

      // 3. Commit transaction
      await transaction.commit();
      return content;
    } catch (error) {
      await transaction.rollback();
      throw new Error(`Content creation failed: ${error.message}`);
    }
  }

  // Create a new version for existing content
  async createVersion(contentId, changeLog, contentData) {
    const latestVersion = await this.versionRepo.getLatestVersion(contentId);

    return this.versionRepo.create({
      contentId: contentId,
      versionNumber: latestVersion ? latestVersion.versionNumber + 1 : 1,
      changeLog: changeLog,
      contentData: contentData,
    });
  }

  // Delete content along with all versions
  async deleteContentWithDependencies(contentId) {
    const transaction = await sequelize.transaction();

    try {
      // 1. Delete all versions first
      await this.versionRepo.model.destroy({
        where: { contentId: contentId },
        transaction
      });

      // 2. Delete the content itself
      const result = await this.contentRepo.delete(contentId, { transaction });

      await transaction.commit();
      return result;
    } catch (error) {
      await transaction.rollback();
      throw new Error(`Content deletion failed: ${error.message}`);
    }
  }
  async updateContent(id, contentData, userId) {
    const transaction = await sequelize.transaction();

    try {
      // 1. Fetch existing content
      const content = await this.contentRepo.findById(id);
      if (!content) {
        await transaction.rollback();
        return null;
      }

      // 2. Remove id from payload to avoid overwriting primary key
      const { id: _, ...updateData } = contentData;

      // 3. Update main content using the instance method
      await this.contentRepo.update(id, { ...updateData, authorId: userId }, { transaction });

      // 4. Create a new version
      const latestVersion = await this.versionRepo.getLatestVersion(id);
      await this.versionRepo.create({
        contentId: id,
        versionNumber: latestVersion ? latestVersion.versionNumber + 1 : 1,
        changeLog: contentData.changeLog || "Updated content",
        contentData: contentData,
      }, { transaction });

      await transaction.commit();

      // 5. Return updated content
      return await this.contentRepo.findById(id);
    } catch (error) {
      await transaction.rollback();
      throw new Error(`Content update failed: ${error.message}`);
    }
  }

  // List contents with pagination and filters
  async listContents({ page = 1, limit = 50, status, category, tag }) {
    try {
      const options = {
        page,
        limit
      };

      // Add where conditions if filters are provided
      if (status || category || tag) {
        options.where = {};
        if (status) {
          options.where.status = status;
        }
        // Note: category and tag filtering would need joins to be implemented properly
      }

      return await this.contentRepo.paginate(options);
    } catch (error) {
      throw new Error(`Content listing failed: ${error.message}`);
    }
  }


}

export default ContentCoreService;
