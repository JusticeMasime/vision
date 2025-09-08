import { NewsletterSubscriber } from '../models/index.js';

class NewsletterSubscriberRepository {
  async create(subscriberData, options = {}) {
    return await NewsletterSubscriber.create(subscriberData, options);
  }

  async findById(id) {
    return await NewsletterSubscriber.findByPk(id, {
      include: ['newsletter', 'user']
    });
  }

  async findByEmail(email) {
    return await NewsletterSubscriber.findOne({ 
      where: { email },
      include: ['newsletter']
    });
  }

  async findAllPaginated(filter = {}, page = 1, pageSize = 10) {
    return await NewsletterSubscriber.findAndCountAll({
      where: filter,
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: [['subscribed_at', 'DESC']],
      include: ['newsletter']
    });
  }

  async findAll(filter = {}) {
    return await NewsletterSubscriber.findAll({
      where: filter,
      include: ['newsletter']
    });
  }

  async update(id, subscriberData) {
    const subscriber = await NewsletterSubscriber.findByPk(id);
    if (!subscriber) return null;
    
    return await subscriber.update(subscriberData);
  }

  async delete(where) {
    return await NewsletterSubscriber.destroy({ where });
  }
  
  async deleteById(id) {
    const subscriber = await NewsletterSubscriber.findByPk(id);
    if (!subscriber) return null;
    
    return await subscriber.destroy();
  }
  
  async count(where = {}) {
    return await NewsletterSubscriber.count({ where });
  }

  async countSubscribers(newsletterId) {
    return await NewsletterSubscriber.count({ 
      where: { newsletter_id: newsletterId }
    });
  }
}

export default new NewsletterSubscriberRepository();