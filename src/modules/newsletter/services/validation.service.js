import Joi from 'joi';
import { uuidSchema } from '../schemas/newsletter.schemas.js';

class ValidationService {
  validate(schema, data, options = {}) {
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      ...options
    });

    if (error) {
      const validationError = new Error('Validation failed');
      validationError.details = error.details;
      validationError.name = 'ValidationError';
      throw validationError;
    }

    return value;
  }

  validateUUID(uuid) {
    return this.validate(uuidSchema, uuid);
  }
}

export const validationService = new ValidationService();