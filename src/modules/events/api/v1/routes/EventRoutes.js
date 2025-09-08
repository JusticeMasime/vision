// routes/eventRoutes.js
import express from 'express';
import EventController from '../controllers/EventController.js';
import { authMiddleware } from '../../../../../../middlewares/auth.middleware.js';
import validate from '../../../middleware/validation.middleware.js';
import { createEventSchema, updateEventSchema, eventIdSchema } from '../../validators/event.validation.js';


const router = express.Router();

// router.use(authMiddleware);
// Event Routes
router.post('/', validate(createEventSchema), EventController.createEvent);
router.get('/', EventController.getEvents);
router.get('/:id', validate(eventIdSchema, 'params'), EventController.getEvent);
router.put('/:id', 
  validate(eventIdSchema, 'params'),
  validate(updateEventSchema),
  EventController.updateEvent
);
router.delete('/:id', validate(eventIdSchema, 'params'), EventController.deleteEvent);

// Additional event-related routes
router.post('/:eventId/resources', EventController.addResource);
router.post('/:eventId/register', EventController.registerForEvent);

export default router;


//todo 

// Event CRUD
// router.post('/', 
//   authMiddleware,
//   validationMiddleware(createEventSchema),
//   eventController.createEvent
// );

// router.get('/', eventController.getEvents);
// router.get('/:id', eventController.getEvent);

// // Event relationships
// router.post('/:eventId/resources',
//   authMiddleware,
//   eventController.addResource
// );

// router.post('/:eventId/register',
//   authMiddleware,
//   eventController.registerForEvent
// );

// router.put('/:id',
//   authMiddleware,
//   validate(eventIdSchema, 'params'),
//   validate(updateEventSchema),
//   eventController.updateEvent
// );

// router.delete('/:id',
//   authMiddleware,
//   validate(eventIdSchema, 'params'),
//   eventController.deleteEvent
// );