import EventService from "../../../services/EventService.js";
import { createEventSchema,updateEventSchema,eventIdSchema } from "../../validators/event.validation.js";


class EventController {
  async createEvent(req, res) {
    try {
      const event = await EventService.createCompleteEvent(req.body);
      res.status(201).json({
        success: true,
        data: event
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getEvent(req, res) {
    try {
      const event = await EventService.getEventWithRelations(req.params.id);
      if (!event) {
        return res.status(404).json({
          success: false,
          error: 'Event not found'
        });
      }
      res.json({
        success: true,
        data: event
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getEvents(req, res) {
    try {
      const { rows, count } = await EventService.getPaginatedEvents(req.query);
      res.json({
        success: true,
        data: rows,
        pagination: {
          total: count,
          page: parseInt(req.query.page) || 1,
          limit: parseInt(req.query.limit) || 10
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async addResource(req, res) {
    try {
      const resource = await EventService.addResource(
        req.params.eventId,
        req.body
      );
      res.status(201).json({
        success: true,
        data: resource
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async registerForEvent(req, res) {
    try {
      const registration = await EventService.registerUser(
        req.params.eventId,
        req.user.id, // From auth middleware
        req.body
      );
      res.status(201).json({
        success: true,
        data: registration
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
  // Add these methods to your EventController class


  async updateEvent(req, res) {
    try {
      const event = await EventService.updateEventWithRelations(
        req.params.id,
        req.body
      );
      
      if (!event) {
        return res.status(404).json({
          success: false,
          error: 'Event not found'
        });
      }
      
      res.json({
        success: true,
        data: event
      });
    } catch (error) {
      if (error.isJoi) {
        return res.status(422).json({
          success: false,
          error: 'Validation error',
          details: error.details
        });
      }
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteEvent(req, res) {
    try {
      const result = await EventService.deleteEventWithRelations(req.params.id);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: 'Event not found'
        });
      }
      
      res.status(204).end();
    } catch (error) {
      if (error.isJoi) {
        return res.status(422).json({
          success: false,
          error: 'Invalid event ID',
          details: error.details
        });
      }
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}



export default new EventController();