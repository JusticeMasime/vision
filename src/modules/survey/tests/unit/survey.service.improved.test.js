import surveyService from '../../services/survey.service.js';

// Mock all repository dependencies
const mockSurveyRepo = {
  create: jest.fn(),
  findById: jest.fn(),
  findAll: jest.fn(),
  update: jest.fn(),
  softDelete: jest.fn()
};

const mockSectionRepo = {
  create: jest.fn(),
  findById: jest.fn(),
  findAllBySurvey: jest.fn(),
  reorderSections: jest.fn()
};

const mockValidationService = {
  validateSurvey: jest.fn(),
  validateSurveySection: jest.fn(),
  validateSurveyQuestion: jest.fn(),
  validateSurveyResponse: jest.fn(),
  validateSurveyAnswer: jest.fn()
};

// Mock the repository imports
jest.mock('../../repository/survey.repository.js', () => {
  return jest.fn().mockImplementation(() => mockSurveyRepo);
});

jest.mock('../../repository/survey-section.repository.js', () => {
  return jest.fn().mockImplementation(() => mockSectionRepo);
});

jest.mock('../../services/validation.service.js', () => mockValidationService);

describe('SurveyService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createSurvey', () => {
    test('should create survey successfully with valid data', async () => {
      // Arrange
      const surveyData = {
        title: 'Test Survey',
        description: 'Test Description',
        status: 'draft'
      };

      const createdSurvey = {
        id: 'survey-uuid',
        ...surveyData,
        created_at: new Date(),
        updated_at: new Date()
      };

      mockValidationService.validateSurvey.mockReturnValue({ error: null });
      mockSurveyRepo.create.mockResolvedValue(createdSurvey);

      // Act
      const result = await surveyService.createSurvey(surveyData);

      // Assert
      expect(mockValidationService.validateSurvey).toHaveBeenCalledWith(surveyData);
      expect(mockSurveyRepo.create).toHaveBeenCalledWith(surveyData);
      expect(result).toEqual(createdSurvey);
    });

    test('should throw error for invalid survey data', async () => {
      // Arrange
      const surveyData = {
        title: '', // Invalid - empty title
        description: 'Test Description'
      };

      const validationError = {
        error: {
          details: [{ message: 'Title is required' }]
        }
      };

      mockValidationService.validateSurvey.mockReturnValue(validationError);

      // Act & Assert
      await expect(surveyService.createSurvey(surveyData))
        .rejects.toThrow('Survey validation failed: Title is required');
      
      expect(mockValidationService.validateSurvey).toHaveBeenCalledWith(surveyData);
      expect(mockSurveyRepo.create).not.toHaveBeenCalled();
    });
  });

  describe('getSurveyById', () => {
    test('should return survey when found', async () => {
      // Arrange
      const surveyId = 'test-uuid';
      const survey = {
        id: surveyId,
        title: 'Test Survey',
        description: 'Test Description'
      };

      mockSurveyRepo.findById.mockResolvedValue(survey);

      // Act
      const result = await surveyService.getSurveyById(surveyId);

      // Assert
      expect(mockSurveyRepo.findById).toHaveBeenCalledWith(surveyId, {
        include: undefined
      });
      expect(result).toEqual(survey);
    });

    test('should return null when survey not found', async () => {
      // Arrange
      const surveyId = 'non-existent-uuid';
      mockSurveyRepo.findById.mockResolvedValue(null);

      // Act
      const result = await surveyService.getSurveyById(surveyId);

      // Assert
      expect(mockSurveyRepo.findById).toHaveBeenCalledWith(surveyId, {
        include: undefined
      });
      expect(result).toBeNull();
    });

    test('should include sections when withSections option is true', async () => {
      // Arrange
      const surveyId = 'test-uuid';
      const options = { withSections: true };
      const survey = {
        id: surveyId,
        title: 'Test Survey',
        sections: []
      };

      mockSurveyRepo.findById.mockResolvedValue(survey);

      // Act
      const result = await surveyService.getSurveyById(surveyId, options);

      // Assert
      expect(mockSurveyRepo.findById).toHaveBeenCalledWith(surveyId, {
        include: ['sections']
      });
      expect(result).toEqual(survey);
    });
  });

  describe('updateSurvey', () => {
    test('should update survey successfully', async () => {
      // Arrange
      const surveyId = 'test-uuid';
      const updateData = {
        title: 'Updated Title',
        description: 'Updated Description'
      };

      const updatedSurvey = {
        id: surveyId,
        ...updateData,
        updated_at: new Date()
      };

      mockValidationService.validateSurvey.mockReturnValue({ error: null });
      mockSurveyRepo.update.mockResolvedValue(updatedSurvey);

      // Act
      const result = await surveyService.updateSurvey(surveyId, updateData);

      // Assert
      expect(mockValidationService.validateSurvey).toHaveBeenCalledWith(updateData);
      expect(mockSurveyRepo.update).toHaveBeenCalledWith(surveyId, updateData);
      expect(result).toEqual(updatedSurvey);
    });

    test('should throw error for invalid update data', async () => {
      // Arrange
      const surveyId = 'test-uuid';
      const updateData = { title: '' };

      const validationError = {
        error: {
          details: [{ message: 'Title cannot be empty' }]
        }
      };

      mockValidationService.validateSurvey.mockReturnValue(validationError);

      // Act & Assert
      await expect(surveyService.updateSurvey(surveyId, updateData))
        .rejects.toThrow('Survey validation failed: Title cannot be empty');
      
      expect(mockSurveyRepo.update).not.toHaveBeenCalled();
    });
  });

  describe('deleteSurvey', () => {
    test('should delete survey successfully', async () => {
      // Arrange
      const surveyId = 'test-uuid';
      mockSurveyRepo.softDelete.mockResolvedValue(true);

      // Act
      const result = await surveyService.deleteSurvey(surveyId);

      // Assert
      expect(mockSurveyRepo.softDelete).toHaveBeenCalledWith(surveyId);
      expect(result).toBe(true);
    });

    test('should return false when survey not found', async () => {
      // Arrange
      const surveyId = 'non-existent-uuid';
      mockSurveyRepo.softDelete.mockResolvedValue(false);

      // Act
      const result = await surveyService.deleteSurvey(surveyId);

      // Assert
      expect(mockSurveyRepo.softDelete).toHaveBeenCalledWith(surveyId);
      expect(result).toBe(false);
    });
  });

  describe('listSurveys', () => {
    test('should return list of surveys', async () => {
      // Arrange
      const surveys = [
        { id: '1', title: 'Survey 1', status: 'draft' },
        { id: '2', title: 'Survey 2', status: 'published' }
      ];

      mockSurveyRepo.findAll.mockResolvedValue(surveys);

      // Act
      const result = await surveyService.listSurveys();

      // Assert
      expect(mockSurveyRepo.findAll).toHaveBeenCalledWith({});
      expect(result).toEqual(surveys);
    });

    test('should filter surveys by status', async () => {
      // Arrange
      const filter = { status: 'published' };
      const surveys = [
        { id: '2', title: 'Survey 2', status: 'published' }
      ];

      mockSurveyRepo.findAll.mockResolvedValue(surveys);

      // Act
      const result = await surveyService.listSurveys(filter);

      // Assert
      expect(mockSurveyRepo.findAll).toHaveBeenCalledWith(filter);
      expect(result).toEqual(surveys);
    });
  });

  describe('createSection', () => {
    test('should create section successfully', async () => {
      // Arrange
      const sectionData = {
        survey_id: 'survey-uuid',
        title: 'Test Section',
        order_index: 0
      };

      const existingSurvey = { id: 'survey-uuid', title: 'Test Survey' };
      const createdSection = {
        id: 'section-uuid',
        ...sectionData
      };

      mockValidationService.validateSurveySection.mockReturnValue({ error: null });
      mockSurveyRepo.findById.mockResolvedValue(existingSurvey);
      mockSectionRepo.create.mockResolvedValue(createdSection);

      // Act
      const result = await surveyService.createSection(sectionData);

      // Assert
      expect(mockValidationService.validateSurveySection).toHaveBeenCalledWith(sectionData);
      expect(mockSurveyRepo.findById).toHaveBeenCalledWith(sectionData.survey_id);
      expect(mockSectionRepo.create).toHaveBeenCalledWith(sectionData);
      expect(result).toEqual(createdSection);
    });

    test('should throw error when survey not found', async () => {
      // Arrange
      const sectionData = {
        survey_id: 'non-existent-uuid',
        title: 'Test Section',
        order_index: 0
      };

      mockValidationService.validateSurveySection.mockReturnValue({ error: null });
      mockSurveyRepo.findById.mockResolvedValue(null);

      // Act & Assert
      await expect(surveyService.createSection(sectionData))
        .rejects.toThrow('Survey not found');
      
      expect(mockSectionRepo.create).not.toHaveBeenCalled();
    });
  });
});
