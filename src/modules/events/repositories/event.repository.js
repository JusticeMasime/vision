// repositories/EventRepository.js
import { Event } from '../models/index.js';
import { BaseRepository } from './BaseRepository.js';
import { Op } from 'sequelize';


class EventRepository extends BaseRepository {
  constructor() {
    super(Event);
  }

  async findByIdWithRelations(id) {
    return await this.model.findByPk(id, {
      include: ['categories', 'resources', 'registrations']
    });
  }

  async findUpcomingEvents(limit = 10) {
    return await this.findAll({
      start_datetime: { [Op.gte]: new Date() }
    }, {
      limit,
      order: [['start_datetime', 'ASC']]
    });
  }
}

export default new EventRepository();
