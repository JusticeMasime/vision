import surveyService from '../../services/survey.service.js';
import SurveyRepository from '../../repository/survey.repository.js';
import validationService from '../../services/validation.service.js';

// Mock all dependencies
jest.mock('../../repository/survey.repository.js');
jest.mock('../../repository/survey-section.repository.js');
jest.mock('../../repository/survey-question.repository.js');
jest.mock('../../repository/survey-response.repository.js');
jest.mock('../../repository/survey-answer.repository.js');
jest.mock('../../repository/survey-analytics.repository.js');
jest.mock('../../services/validation.service.js');

describe('SurveyService', () => {
  beforeEach(() => {
    // Clear all mocks
    jest.clearAllMocks();
  });

  describe('getAllSurveys', () => {
    test('should return surveys with pagination', async () => {
      const result = await surveyService.getAllSurveys({}, { page: 1, limit: 10 });
      
      expect(result).toHaveProperty('surveys');
      expect(result).toHaveProperty('total');
      expect(Array.isArray(result.surveys)).toBe(true);
      expect(typeof result.total).toBe('number');
    });

    test('should filter surveys by status', async () => {
      const result = await surveyService.getAllSurveys({ status: 'active' }, { page: 1, limit: 10 });
      
      result.surveys.forEach(survey => {
        expect(survey.status).toBe('active');
      });
    });
  });

  describe('getSurveyById', () => {
    test('should return survey when found', async () => {
      // First get all surveys to get a valid ID
      const allSurveys = await surveyService.getAllSurveys();
      if (allSurveys.surveys.length > 0) {
        const surveyId = allSurveys.surveys[0].id;
        const survey = await surveyService.getSurveyById(surveyId);
        
        expect(survey).toBeTruthy();
        expect(survey.id).toBe(surveyId);
      }
    });

    test('should return null when survey not found', async () => {
      const survey = await surveyService.getSurveyById('non-existent-id');
      expect(survey).toBeNull();
    });
  });

  describe('createSurvey', () => {
    test('should create a new survey', async () => {
      const surveyData = {
        title: 'Test Survey',
        description: 'Test Description',
        status: 'draft',
        sections: [
          {
            title: 'Section 1',
            questions: [
              {
                question_text: 'Test Question',
                question_type: 'text',
                is_required: true
              }
            ]
          }
        ]
      };

      const survey = await surveyService.createSurvey(surveyData);
      
      expect(survey).toBeTruthy();
      expect(survey.id).toBeDefined();
      expect(survey.title).toBe(surveyData.title);
      expect(survey.sections).toHaveLength(1);
      expect(survey.sections[0].questions).toHaveLength(1);
    });
  });

  describe('updateSurvey', () => {
    test('should update existing survey', async () => {
      // First create a survey
      const surveyData = {
        title: 'Original Title',
        description: 'Original Description'
      };
      const createdSurvey = await surveyService.createSurvey(surveyData);

      // Then update it
      const updateData = {
        title: 'Updated Title'
      };
      const updatedSurvey = await surveyService.updateSurvey(createdSurvey.id, updateData);

      expect(updatedSurvey).toBeTruthy();
      expect(updatedSurvey.title).toBe('Updated Title');
      expect(updatedSurvey.description).toBe('Original Description');
    });
  });

  describe('deleteSurvey', () => {
    test('should delete existing survey', async () => {
      // First create a survey
      const surveyData = {
        title: 'Survey to Delete',
        description: 'This will be deleted'
      };
      const createdSurvey = await surveyService.createSurvey(surveyData);

      // Then delete it
      const deleted = await surveyService.deleteSurvey(createdSurvey.id);
      expect(deleted).toBe(true);

      // Verify it's gone
      const survey = await surveyService.getSurveyById(createdSurvey.id);
      expect(survey).toBeNull();
    });
  });
});
