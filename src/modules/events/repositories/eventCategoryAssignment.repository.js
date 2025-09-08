import { EventCategoryAssignment } from "../models/index.js";
import { BaseRepository } from "./BaseRepository.js";

class EventCategoryAssignmentRepository extends BaseRepository {
  constructor() {
    super(EventCategoryAssignment);
  }

  async assignCategories(eventId, categoryIds) {
    const assignments = categoryIds.map(categoryId => ({
      event_id: eventId,
      category_id: categoryId
    }));
    return await this.model.bulkCreate(assignments);
  }
}

export default new EventCategoryAssignmentRepository();