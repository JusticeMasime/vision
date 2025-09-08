// validators/contentValidators.js
import Joi from 'joi';
import { ContentStatus, ContentTypes } from './../../../../../constants/index.js';

// Base content validator
const contentSchema = Joi.object({
  title: Joi.string().required().min(3).max(255),
  slug: Joi.string().required().regex(/^[a-z0-9-]+$/),
  type: Joi.string().valid(...Object.values(ContentTypes)).required(),
  status: Joi.string().valid(...Object.values(ContentStatus)).default('draft'),
  body: Joi.string().required().min(10),
  excerpt: Joi.string().max(500),
  featuredImageId: Joi.string().uuid(),
  seoTitle: Joi.string().max(100),
  seoDescription: Joi.string().max(300),
  seoKeywords: Joi.array().items(Joi.string().max(50)),
  categoryIds: Joi.array().items(Joi.string().uuid()),
  tagIds: Joi.array().items(Joi.string().uuid())
});

// Content creation validator
export const validateCreateContent = (data) => 
  contentSchema.validate(data, { abortEarly: false });

// Content update validator
export const validateUpdateContent = (data) =>
  contentSchema.keys({
    title: Joi.string().min(3).max(255),
    slug: Joi.string().regex(/^[a-z0-9-]+$/),
    type: Joi.string().valid(...Object.values(ContentTypes)),
    changeLog: Joi.string().when('body', {
      is: Joi.exist(),
      then: Joi.string().required(),
      otherwise: Joi.string()
    })
  }).validate(data, { abortEarly: false });

// Category validator
export const validateCategory = (data) => 
  Joi.object({
    name: Joi.string().required().min(2).max(100),
    slug: Joi.string().required().regex(/^[a-z0-9-]+$/),
    description: Joi.string().max(500),
    parentId: Joi.string().uuid().allow(null),
    imageId: Joi.string().uuid().allow(null)
  }).validate(data, { abortEarly: false });


// Comment validator
export const validateComment = (data) => 
  Joi.object({
    body: Joi.string().required().min(3).max(1000),
    parentId: Joi.string().uuid(),
    status: Joi.string().valid('pending', 'approved', 'rejected').default('pending')
  }).validate(data, { abortEarly: false });

// Rating validator
export const validateRating = (data) =>
  Joi.object({
    rating: Joi.number().integer().min(1).max(5).required()
  }).validate(data, { abortEarly: false });

  export const validateTag = (data) => Joi.object({
  name: Joi.string().required().min(2).max(100),
  slug: Joi.string().required().pattern(/^[a-z0-9-]+$/),
}).validate(data, { abortEarly: false });


