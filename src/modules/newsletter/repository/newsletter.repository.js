// newsletter.repository.js
import { Newsletter } from '../models/index.js';

class NewsletterRepository {
  async create(newsletterData, options = {}) {
    return await Newsletter.create(newsletterData, options);
  }

  async findById(id) {
    return await Newsletter.findByPk(id, {
      include: [
        { association: 'subscribers' },
        { association: 'logs' }
      ]
    });
  }

  async findAll(filter = {}) {
    return await Newsletter.findAll({
      where: filter,
      include: [
        { association: 'subscribers' },
        { association: 'logs' }
      ]
    });
  }

  async update(id, newsletterData) {
    const newsletter = await Newsletter.findByPk(id);
    if (!newsletter) return null;
    
    return await newsletter.update(newsletterData);
  }

  async delete(id) {
    const newsletter = await Newsletter.findByPk(id);
    if (!newsletter) return null;
    
    return await newsletter.destroy();
  }
  async findAllPaginated(filter = {}, page = 1, pageSize = 10, includeAssociations = true) {
    const options = {
      where: filter,
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order: [['created_at', 'DESC']]
    };

    if (includeAssociations) {
      options.include = [
        { association: 'subscribers' },
        { association: 'logs' }
      ];
    }

    return await Newsletter.findAndCountAll(options);
  }

  async count(filter = {}) {
    return await Newsletter.count({ where: filter });
  }

    async findAndCountAll(options = {}) {
    return await Newsletter.findAndCountAll({
      include: [
        { association: 'subscribers' },
        { association: 'logs' }
      ],
      ...options
    });
  }
  
}

export default new NewsletterRepository();