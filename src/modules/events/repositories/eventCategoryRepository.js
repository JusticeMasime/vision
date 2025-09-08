import { EventCategory } from '../models/index.js';
import { BaseRepository } from './BaseRepository.js';

class EventCategoryRepository extends BaseRepository {
  constructor() {
    super(EventCategory);
  }
}

export default new EventCategoryRepository();