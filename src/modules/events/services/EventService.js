import sequelize from '../../../../bootstrap/db.connection.js';
import { Op } from 'sequelize';
import eventRepository from '../repositories/event.repository.js';
import eventCategoryAssignmentRepository from '../repositories/eventCategoryAssignment.repository.js';
import eventResourceRepository from '../repositories/eventResource.repository.js';
import eventRegistrationRepository from '../repositories/eventRegistration.repository.js';

class EventService {
  // Create event with all relationships
  async createCompleteEvent(eventData) {
    const transaction = await sequelize.transaction();
    
    try {
      // 1. Create main event
      const event = await eventRepository.create(eventData.event, { transaction });
   

      // 2. Handle categories
      if (eventData.categories?.length) {
        await eventCategoryAssignmentRepository.assignCategories(
          event.id,
          eventData.categories,
          { transaction }
        );
      }

      // 3. Handle resources
      if (eventData.resources?.length) {
        await Promise.all(eventData.resources.map(resource => 
          eventResourceRepository.create(
            { ...resource, event_id: event.id },
            { transaction }
          )
        ))
      }

      await transaction.commit();
      return this.getEventWithRelations(event.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  // Get event with all relations
  async getEventWithRelations(id) {
    return await eventRepository.findByIdWithRelations(id);
  }

  // Get paginated events with filters
  async getPaginatedEvents({ page = 1, limit = 50, ...filters }) {
    const offset = (page - 1) * limit;
    
    const where = {};
    if (filters.startDate) where.start_datetime = { [Op.gte]: new Date(filters.startDate) };
    if (filters.endDate) where.end_datetime = { [Op.lte]: new Date(filters.endDate) };
    if (filters.event_type) where.event_type = filters.event_type;
    
    return await eventRepository.findAndCountAll(where, {
      limit: parseInt(limit),
      offset,
      order: [['start_datetime', 'ASC']],
      include: ['categories']
    });
  }

  // Update event and relationships
  async updateEvent(id, eventData) {
    const transaction = await sequelize.transaction();
    
    try {
      // Update main event
      const event = await eventRepository.update(id, eventData.event, { transaction });

      // Update categories if provided
      if (eventData.categories) {
        await eventCategoryAssignmentRepository.delete({ event_id: id }, { transaction });
        if (eventData.categories.length) {
          await eventCategoryAssignmentRepository.assignCategories(
            id,
            eventData.categories,
            { transaction }
          );
        }
      }

      await transaction.commit();
      return this.getEventWithRelations(id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  // Add resource to event
  async addResource(eventId, resourceData) {
    return await eventResourceRepository.create({
      ...resourceData,
      event_id: eventId
    });
  }

  // Register user for event
  async registerUser(eventId, userId, registrationData = {}) {
    return await eventRegistrationRepository.create({
      event_id: eventId,
      user_id: userId,
      registration_date: new Date(),
      attendance_status: 'registered',
      feedback_submitted: false,
      ...registrationData
    });
  }
  
async updateEventWithRelations(id, eventData) {
  const transaction = await sequelize.transaction();
  
  try {
    // 1. Update main event
    const event = await eventRepository.update(id, eventData.event, { transaction });

    // 2. Handle categories if provided
    if (eventData.categories !== undefined) {
      // Remove existing assignments
      await eventCategoryAssignmentRepository.delete({ event_id: id }, { transaction });
      
      // Add new assignments if provided
      if (eventData.categories.length > 0) {
        await eventCategoryAssignmentRepository.assignCategories(
          id,
          eventData.categories,
          { transaction }
        );
      }
    }

    // 3. Handle resources if provided
    if (eventData.resources !== undefined) {
      // Delete existing resources (optional - depends on your business logic)
      // await eventResourceRepository.delete({ event_id: id }, { transaction });
      
      // Add new resources
      await Promise.all(eventData.resources.map(resource => 
        eventResourceRepository.create(
          { ...resource, event_id: id },
          { transaction }
        )
      ))
    }

    await transaction.commit();
    return this.getEventWithRelations(id);
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}
async deleteEventWithRelations(id) {
  const transaction = await sequelize.transaction();
  
  try {
    // 1. Delete dependent records first (to maintain referential integrity)
    await eventCategoryAssignmentRepository.delete({ event_id: id }, { transaction });
    await eventResourceRepository.delete({ event_id: id }, { transaction });
    await eventRegistrationRepository.delete({ event_id: id }, { transaction });
    
    // 2. Delete main event
    const result = await eventRepository.delete(id, { transaction });
    
    await transaction.commit();
    return result;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}
}

export default new EventService();