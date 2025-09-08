// newsletterSubscriber.service.js
import { BaseService } from './base.service.js';
import { newsletterSubscriberRepository, newsletterRepository } from '../repository/index.js';
import sequelize from '../../../../bootstrap/db.connection.js';
import { Op } from 'sequelize';
import { validationService } from './validation.service.js';
import { subscriberCreateSchema, bulkSubscribeSchema, unsubscribeSchema } from '../schemas/newsletter.schemas.js';

export class NewsletterSubscriberService extends BaseService {
  constructor() {
    super(newsletterSubscriberRepository);
  }

  async subscribeUser(newsletterId, userData) {
    const validated = validationService.validate(subscriberCreateSchema, {
      newsletterId,
      ...userData
    });

    return await sequelize.transaction(async (t) => {
      const newsletter = await newsletterRepository.findById(validated.newsletterId, { transaction: t });
      if (!newsletter) throw new Error('Newsletter not found');

      const existing = await this.repository.findAll({
        where: {
          [Op.or]: [
            { email: validated.email },
            { user_id: validated.user_id || null }
          ],
          newsletter_id: validated.newsletterId
        },
        transaction: t
      });

      if (existing.length > 0) throw new Error('User already subscribed');
      return await this.repository.create(validated, { transaction: t });
    });
  }

  async bulkSubscribeUsers(newsletterId, usersData) {
    validationService.validateUUID(newsletterId);
    const validatedUsers = validationService.validate(bulkSubscribeSchema, usersData);

    return await sequelize.transaction(async (t) => {
      const newsletter = await newsletterRepository.findById(newsletterId, { transaction: t });
      if (!newsletter) throw new Error('Newsletter not found');

      const results = [];
      for (const user of validatedUsers) {
        try {
          const existing = await this.repository.findAll({
            where: {
              [Op.or]: [
                { email: user.email },
                { user_id: user.user_id || null }
              ],
              newsletter_id: newsletterId
            },
            limit: 1,
            transaction: t
          });

          if (existing.length === 0) {
            const subscriber = await this.repository.create({
              newsletter_id: newsletterId,
              ...user
            }, { transaction: t });
            results.push({ success: true, data: subscriber });
          } else {
            results.push({ success: false, error: 'Already subscribed', email: user.email });
          }
        } catch (error) {
          results.push({ success: false, error: error.message, email: user.email });
        }
      }
      return results;
    });
  }
  async unsubscribe(identifier, newsletterId) {
    const validated = validationService.validate(unsubscribeSchema, {
      identifier,
      newsletterId
    });

    return await sequelize.transaction(async (t) => {
      const where = { newsletter_id: validated.newsletterId };
      
      if (validated.identifier.includes('@')) {
        where.email = validated.identifier;
      } else {
        where.user_id = validated.identifier;
      }

      const result = await this.repository.delete(where, { transaction: t });
      if (result === 0) throw new Error('Subscription not found');
      return { success: true };
    });
  }




  async getSubscriberStats(newsletterId) {
    await this.validateUUID(newsletterId);

    const total = await this.repository.count({ newsletter_id: newsletterId });
    const withUserAccounts = await this.repository.count({
      newsletter_id: newsletterId,
      user_id: { [Op.ne]: null }
    });

    return {
      totalSubscribers: total,
      withUserAccounts,
      guestSubscribers: total - withUserAccounts
    };
  }
}

export const newsletterSubscriberService = new NewsletterSubscriberService();