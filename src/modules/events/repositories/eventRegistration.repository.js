// repositories/EventRegistrationRepository.js
import { EventRegistration } from '../models/index.js';
import { BaseRepository } from './BaseRepository.js';

class EventRegistrationRepository extends BaseRepository {
  constructor() {
    super(EventRegistration);
  }

  async findByEventAndUser(eventId, userId) {
    return await this.findOne({
      event_id: eventId,
      user_id: userId
    });
  }
}

export default new EventRegistrationRepository();