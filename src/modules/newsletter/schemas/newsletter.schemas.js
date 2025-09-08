import Joi from 'joi';

// UUID validation schema
export const uuidSchema = Joi.string().uuid().required();

// Newsletter schemas
export const newsletterCreateSchema = Joi.object({
  subject: Joi.string().required().min(1).max(500),
  body: Joi.string().required().min(1),
  status: Joi.string().valid('draft', 'sent', 'sending').default('draft'),
  created_by: Joi.string().uuid().required()
});

export const newsletterUpdateSchema = Joi.object({
  subject: Joi.string().min(1).max(500),
  body: Joi.string().min(1),
  status: Joi.string().valid('draft', 'sent', 'sending')
}).min(1);

export const newsletterSendSchema = Joi.object({
  newsletterId: Joi.string().uuid().required(),
  senderId: Joi.string().uuid().required()
});

// Subscriber schemas
export const subscriberCreateSchema = Joi.object({
  newsletterId: Joi.string().uuid().required(),
  email: Joi.string().email().required(),
  user_id: Joi.string().uuid().optional().allow(null)
});

export const bulkSubscribeSchema = Joi.array().items(Joi.object({
  email: Joi.string().email().required(),
  user_id: Joi.string().uuid().optional().allow(null)
})).min(1).max(100);

export const unsubscribeSchema = Joi.object({
  identifier: Joi.string().required(), // Can be email or user_id
  newsletterId: Joi.string().uuid().required()
});

// Log schemas
export const logCreateSchema = Joi.object({
  newsletter_id: Joi.string().uuid().required(),
  event_type: Joi.string().required(),
  status: Joi.string().required(),
  created_by: Joi.string().uuid().optional()
});

export const logUpdateSchema = Joi.object({
  status: Joi.string().required()
});
