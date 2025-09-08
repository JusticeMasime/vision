import Joi from 'joi';

// Common schemas
const uuidSchema = Joi.string().uuid();

const dateSchema = Joi.date().iso();

// Base event schema
const eventBaseSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  slug: Joi.string().regex(/^[a-z0-9-]+$/),
  description: Joi.string().allow('').optional(),
  event_type: Joi.string().valid('conference', 'workshop', 'meetup'),
  start_datetime: dateSchema,
  end_datetime: dateSchema.when('start_datetime', {
    is: Joi.exist(),
    then: Joi.date().iso().greater(Joi.ref('start_datetime'))
  }),
  location_type: Joi.string().valid('physical', 'virtual', 'hybrid'),
  status: Joi.string().valid('draft', 'published', 'cancelled')
}).options({ stripUnknown: true });

// Full create schema
export const createEventSchema = Joi.object({
  event: eventBaseSchema.keys({
    title: Joi.required(),
    start_datetime: Joi.required()
  }),
  categories: Joi.array().items(uuidSchema).min(1),
  resources: Joi.array().items(
    Joi.object({
      title: Joi.string().required(),
      resource_type: Joi.string().valid('pdf', 'video', 'link'),
      url: Joi.string().uri().required()
    })
  )
});

// Update schema (all fields optional)
export const updateEventSchema = Joi.object({
  event: eventBaseSchema,
  categories: Joi.array().items(uuidSchema),
  resources: Joi.array().items(
    Joi.object({
      id: uuidSchema, // For existing resources
      title: Joi.string(),
      url: Joi.string().uri()
    })
  )
}).min(1); // At least one field must be provided

// ID validation
export const eventIdSchema = Joi.object({
  id: uuidSchema.required()
});