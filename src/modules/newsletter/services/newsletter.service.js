// newsletter.service.js
import { BaseService } from './base.service.js';
import { newsletterRepository } from '../repository/index.js';
import { validationService } from './validation.service.js';
import sequelize from '../../../../bootstrap/db.connection.js';
// Import the newsletterLogService to avoid circular dependency issues
// import { newsletterLogService } from './newsletterLog.service.js';
import { newsletterCreateSchema, newsletterUpdateSchema, newsletterSendSchema } from '../schemas/newsletter.schemas.js';

export class NewsletterService extends BaseService {
  constructor() {
    super(newsletterRepository);
  }

  async createNewsletter(newsletterData, creatorId) {
    const validatedData = validationService.validate(newsletterCreateSchema, {
      ...newsletterData,
      created_by: creatorId
    });

    return await sequelize.transaction(async (t) => {
      return await this.repository.create(validatedData, { transaction: t });
    });
  }

    async updateNewsletter(id, updateData) {
    validationService.validateUUID(id);
    const validatedData = validationService.validate(newsletterUpdateSchema, updateData);

    return await sequelize.transaction(async (t) => {
      const newsletter = await this.repository.findById(id);
      if (!newsletter) {
        throw new Error('Newsletter not found');
      }
      return await newsletter.update(validatedData, { transaction: t });
    });
  }


  async sendNewsletter(newsletterId, senderId) {
    const { newsletterId: validNewsletterId, senderId: validSenderId } = 
      validationService.validate(newsletterSendSchema, { newsletterId, senderId });

    return await sequelize.transaction(async (t) => {
      const newsletter = await this.repository.findById(validNewsletterId, { transaction: t });
      if (!newsletter) throw new Error('Newsletter not found');

      const log = await newsletterLogService.createLog({
        newsletter_id: validNewsletterId,
        event_type: 'dispatch_started',
        status: 'processing',
        created_by: validSenderId
      }, { transaction: t });

      await newsletter.update({ status: 'sending' }, { transaction: t });
      return { newsletter, log };
    });
  }
  async getNewsletterWithSubscribers(id) {
    await this.validateUUID(id);
    return await this.repository.findById(id, {
      include: ['subscribers']
    });
  }

 // newsletter.service.js
async getPaginatedNewsletters(filter = {}, page = 1, pageSize = 10) {
    const options = {
      where: filter,
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: [['createdAt', 'DESC']],
      distinct: true,
      include: [
        {
          association: 'subscribers',
          attributes: ['id', 'email'],
          required: false
        },
        {
          association: 'logs',
          attributes: ['id', 'event_type', 'status'],
          required: false,
          limit: 1,
          order: [['createdAt', 'DESC']]
        }
      ]
    };

    const { rows, count } = await this.repository.findAndCountAll(options);
    
    return {
      data: rows,
      pagination: {
        currentPage: page,
        pageSize,
        totalItems: count,
        totalPages: Math.ceil(count / pageSize)
      }
    };
  }
}

export const newsletterService = new NewsletterService();