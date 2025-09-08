// schemas/newsletter.schemas.js
import Joi from 'joi';
import { newsletterStatuses } from '../constants.js';

// Base UUID validation
const uuidSchema = Joi.string().guid({
  version: ['uuidv4'],
  separator: '-'
}).required();

// Common schemas
const emailSchema = Joi.string().email().required();
const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(10)
});

// Newsletter schemas
export const newsletterCreateSchema = Joi.object({
  subject: Joi.string().min(5).max(200).required(),
  body: Joi.string().min(10).required(),
  status: Joi.string().valid(...Object.values(newletterStatuses)).default('draft'),
  created_by: uuidSchema
});

export const newsletterUpdateSchema = Joi.object({
  subject: Joi.string().min(5).max(200),
  body: Joi.string().min(10),
  status: Joi.string().valid(...Object.values(newletterStatuses))
}).min(1); // At least one field required

export const newsletterSendSchema = Joi.object({
  newsletterId: uuidSchema,
  senderId: uuidSchema
});

// Subscriber schemas
export const subscriberCreateSchema = Joi.object({
  newsletterId: uuidSchema,
  user_id: uuidSchema.optional().allow(null),
  email: emailSchema.when('user_id', {
    is: null,
    then: Joi.required(),
    otherwise: Joi.optional()
  }),
  subscribed_at: Joi.date().default(() => new Date(), 'current date')
});

export const bulkSubscribeSchema = Joi.array().items(
  Joi.object({
    user_id: uuidSchema.optional().allow(null),
    email: emailSchema.required()
  })
).min(1);

export const unsubscribeSchema = Joi.object({
  identifier: Joi.alternatives().try(
    emailSchema,
    uuidSchema
  ).required(),
  newsletterId: uuidSchema
});

// Log schemas
export const logCreateSchema = Joi.object({
  newsletterId: uuidSchema,
  event_type: Joi.string().valid('dispatch_started', 'dispatch_completed', 'error_occurred').required(),
  status: Joi.string().valid('processing', 'completed', 'failed').required(),
  created_by: uuidSchema.optional()
});

export const logUpdateSchema = Joi.object({
  status: Joi.string().valid('processing', 'completed', 'failed').required()
});