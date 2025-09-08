// newsletterLog.service.js
import { BaseService } from './base.service.js';
import { newsletterLogRepository, newsletterRepository } from '../repository/index.js';
import sequelize from '../../../../bootstrap/db.connection.js';
import { validationService } from './validation.service.js';
import { logCreateSchema, logUpdateSchema } from '../schemas/newsletter.schemas.js';

export class NewsletterLogService extends BaseService {
  constructor() {
    super(newsletterLogRepository);
  }

  async createLog(logData, options = {}) {
    const validated = validationService.validate(logCreateSchema, logData);
    return await sequelize.transaction(async (t) => {
      const transactionOptions = { ...options, transaction: t };
      const newsletter = await newsletterRepository.findById(
        validated.newsletterId, 
        transactionOptions
      );
      if (!newsletter) throw new Error('Newsletter not found');
      return await this.repository.create(validated, transactionOptions);
    });
  }

  async getNewsletterLogs(newsletterId, page = 1, pageSize = 20) {
    await this.validateUUID(newsletterId);

    const { rows, count } = await this.repository.findByNewsletterIdPaginated(
      newsletterId,
      page,
      pageSize
    );

    return {
      logs: rows,
      pagination: {
        currentPage: page,
        pageSize,
        totalItems: count,
        totalPages: Math.ceil(count / pageSize)
      }
    };
  }

  async updateLogStatus(logId, newStatus) {
    validationService.validateUUID(logId);
    const validated = validationService.validate(logUpdateSchema, { status: newStatus });

    return await sequelize.transaction(async (t) => {
      const log = await this.repository.findById(logId, { transaction: t });
      if (!log) throw new Error('Log entry not found');
      return await log.update(validated, { transaction: t });
    });
  }

}

export const newsletterLogService = new NewsletterLogService();