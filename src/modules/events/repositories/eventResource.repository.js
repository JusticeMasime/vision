// repositories/EventResourceRepository.js
import { EventResource } from '../models/index.js';
import { BaseRepository } from './BaseRepository.js';

class EventResourceRepository extends BaseRepository {
  constructor() {
    super(EventResource);
  }

  async findByEvent(eventId) {
    return await this.findAll({
      event_id: eventId
    });
  }
}

export default new EventResourceRepository();