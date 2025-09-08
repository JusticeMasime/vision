import {
  surveySchema,
  surveySectionSchema,
  surveyQuestionSchema,
  surveyResponseSchema,
  surveyAnswerSchema,
  surveyAnalyticsSchema
} from '../api/validators/survey.validator.js';

class ValidationService {
  validateSurvey(data) {
    return surveySchema.validate(data, { abortEarly: false });
  }

  validateSurveySection(data) {
    return surveySectionSchema.validate(data, { abortEarly: false });
  }

  validateSurveyQuestion(data) {
    return surveyQuestionSchema.validate(data, { abortEarly: false });
  }

  validateSurveyResponse(data) {
    return surveyResponseSchema.validate(data, { abortEarly: false });
  }

  validateSurveyAnswer(data) {
    return surveyAnswerSchema.validate(data, { abortEarly: false });
  }

  validateSurveyAnalytics(data) {
    return surveyAnalyticsSchema.validate(data, { abortEarly: false });
  }

  handleValidationError(error, res) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message.replace(/"/g, '')
    }));
    return res.status(400).json({ errors });
  }
}

export default new ValidationService();