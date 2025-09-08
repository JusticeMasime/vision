import Joi from 'joi';

export const surveySchema = Joi.object({
  title: Joi.string().required().min(3).max(255),
  description: Joi.string().allow('').max(1000),
  status: Joi.string().valid('draft', 'published', 'archived').default('draft'),
  is_public: Joi.boolean().default(false),
  requires_login: Joi.boolean().default(false),
  start_date: Joi.date().allow(null),
  end_date: Joi.date().allow(null).min(Joi.ref('start_date'))
    .when('start_date', {
      is: Joi.exist(),
      then: Joi.date().min(Joi.ref('start_date')),
      otherwise: Joi.date().allow(null)
    })
});

export const surveySectionSchema = Joi.object({
  survey_id: Joi.string().uuid().required(),
  title: Joi.string().required().min(3).max(255),
  description: Joi.string().allow('').max(1000),
  order_index: Joi.number().integer().min(0).required(),
  is_repeatable: Joi.boolean().default(false)
});

export const surveyQuestionSchema = Joi.object({
  section_id: Joi.string().uuid().required(),
  question_text: Joi.string().required().min(3).max(1000),
  question_type: Joi.string().valid(
    'text', 
    'textarea', 
    'radio', 
    'checkbox', 
    'dropdown', 
    'rating',
    'date',
    'file'
  ).required(),
  is_required: Joi.boolean().default(false),
  order_index: Joi.number().integer().min(0).required(),
  config: Joi.object({
    options: Joi.array().items(Joi.string()),
    min: Joi.number(),
    max: Joi.number(),
    steps: Joi.number(),
    allowed_types: Joi.array().items(Joi.string())
  }).unknown(true)
});

export const surveyResponseSchema = Joi.object({
  survey_id: Joi.string().uuid().required(),
  user_id: Joi.string().uuid().allow(null),
  session_id: Joi.string().max(255),
  ip_address: Joi.string().ip(),
  user_agent: Joi.string().max(1000),
  status: Joi.string().valid('started', 'completed', 'abandoned').default('started'),
  started_at: Joi.date().default(Date.now),
  submitted_at: Joi.date().allow(null)
});

export const surveyAnswerSchema = Joi.object({
  response_id: Joi.string().uuid().required(),
  question_id: Joi.string().uuid().required(),
  answer_value: Joi.alternatives().try(
    Joi.string(),
    Joi.number(),
    Joi.boolean(),
    Joi.array().items(Joi.string())
  ).required()
});

export const surveyAnalyticsSchema = Joi.object({
  survey_id: Joi.string().uuid().required(),
  question_id: Joi.string().uuid().required(),
  answer_value: Joi.alternatives().try(
    Joi.string(),
    Joi.number(),
    Joi.boolean()
  ).required(),
  response_count: Joi.number().integer().min(0).default(0)
});