// newsletterLog.repository.js
import { NewsletterLog } from '../models/index.js';

class NewsletterLogRepository {
  async create(logData, options = {}) {
    return await NewsletterLog.create(logData, options);
  }

  async findById(id) {
    return await NewsletterLog.findByPk(id, {
      include: ['newsletter']
    });
  }

  async findByNewsletterId(newsletterId) {
    return await NewsletterLog.findAll({
      where: { newsletter_id: newsletterId },
      order: [['created_at', 'DESC']]
    });
  }

  async findAll(filter = {}) {
    return await NewsletterLog.findAll({
      where: filter,
      include: ['newsletter']
    });
  }

  async countLogs(newsletterId, eventType) {
    const where = { newsletter_id: newsletterId };
    if (eventType) where.event_type = eventType;
    
    return await NewsletterLog.count({ where });
  }

  async getLatestStatus(newsletterId) {
    return await NewsletterLog.findOne({
      where: { newsletter_id: newsletterId },
      order: [['created_at', 'DESC']]
    });
  }
    async findByNewsletterIdPaginated(newsletterId, page = 1, pageSize = 20) {
    return await NewsletterLog.findAndCountAll({
      where: { newsletter_id: newsletterId },
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: [['created_at', 'DESC']]
    });
  }
}

export default new NewsletterLogRepository();