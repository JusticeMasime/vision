import request from 'supertest';
import app from '../../../app.js';

describe('Survey API Integration Tests', () => {
  let surveyId;
  let sectionId;

  beforeAll(async () => {
    // Setup test data if needed
    // Note: This would ideally use a test database
  });

  afterAll(async () => {
    // Cleanup test data
    if (surveyId) {
      await request(app).delete(`/api/v1/surveys/surveys/${surveyId}`);
    }
  });

  describe('POST /api/v1/surveys/surveys', () => {
    test('should create a new survey', async () => {
      const surveyData = {
        title: 'Integration Test Survey',
        description: 'This is a test survey for integration testing',
        status: 'draft',
        is_public: false,
        requires_login: false
      };

      const response = await request(app)
        .post('/api/v1/surveys/surveys')
        .send(surveyData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(surveyData.title);
      expect(response.body.data.description).toBe(surveyData.description);
      expect(response.body.data.status).toBe(surveyData.status);

      // Store for cleanup
      surveyId = response.body.data.id;
    });

    test('should return 400 for invalid survey data', async () => {
      const invalidSurveyData = {
        title: '', // Empty title should fail validation
        description: 'Test Description'
      };

      const response = await request(app)
        .post('/api/v1/surveys/surveys')
        .send(invalidSurveyData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('validation failed');
    });
  });

  describe('GET /api/v1/surveys/surveys', () => {
    test('should return list of surveys', async () => {
      const response = await request(app)
        .get('/api/v1/surveys/surveys')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('should filter surveys by status', async () => {
      const response = await request(app)
        .get('/api/v1/surveys/surveys?status=draft')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      
      // Check if all returned surveys have draft status
      response.body.data.forEach(survey => {
        expect(survey.status).toBe('draft');
      });
    });

    test('should filter surveys by public status', async () => {
      const response = await request(app)
        .get('/api/v1/surveys/surveys?is_public=true')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('GET /api/v1/surveys/surveys/:id', () => {
    test('should return survey by id', async () => {
      if (!surveyId) {
        // Create a survey for this test if none exists
        const createResponse = await request(app)
          .post('/api/v1/surveys/surveys')
          .send({
            title: 'Test Survey for Get',
            description: 'Test Description',
            status: 'draft'
          });
        surveyId = createResponse.body.data.id;
      }

      const response = await request(app)
        .get(`/api/v1/surveys/surveys/${surveyId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id', surveyId);
      expect(response.body.data).toHaveProperty('title');
      expect(response.body.data).toHaveProperty('description');
    });

    test('should return survey with sections when requested', async () => {
      if (!surveyId) return; // Skip if no survey created

      const response = await request(app)
        .get(`/api/v1/surveys/surveys/${surveyId}?withSections=true`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('sections');
    });

    test('should return 404 for non-existent survey', async () => {
      const nonExistentId = '00000000-0000-4000-8000-000000000000';
      
      const response = await request(app)
        .get(`/api/v1/surveys/surveys/${nonExistentId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Survey not found');
    });
  });

  describe('PUT /api/v1/surveys/surveys/:id', () => {
    test('should update existing survey', async () => {
      if (!surveyId) return; // Skip if no survey created

      const updateData = {
        title: 'Updated Test Survey',
        description: 'Updated description for integration testing'
      };

      const response = await request(app)
        .put(`/api/v1/surveys/surveys/${surveyId}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.description).toBe(updateData.description);
    });

    test('should return 404 for non-existent survey', async () => {
      const nonExistentId = '00000000-0000-4000-8000-000000000000';
      
      const response = await request(app)
        .put(`/api/v1/surveys/surveys/${nonExistentId}`)
        .send({ title: 'Updated Title' })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Survey not found');
    });
  });

  describe('POST /api/v1/surveys/sections', () => {
    test('should create a new section', async () => {
      if (!surveyId) return; // Skip if no survey created

      const sectionData = {
        survey_id: surveyId,
        title: 'Test Section',
        description: 'This is a test section',
        order_index: 0
      };

      const response = await request(app)
        .post('/api/v1/surveys/sections')
        .send(sectionData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(sectionData.title);
      expect(response.body.data.survey_id).toBe(surveyId);

      // Store for other tests
      sectionId = response.body.data.id;
    });

    test('should return 400 for invalid section data', async () => {
      const invalidSectionData = {
        survey_id: 'invalid-uuid',
        title: '',
        order_index: -1
      };

      const response = await request(app)
        .post('/api/v1/surveys/sections')
        .send(invalidSectionData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('validation failed');
    });
  });

  describe('POST /api/v1/surveys/questions', () => {
    test('should create a new question', async () => {
      if (!sectionId) return; // Skip if no section created

      const questionData = {
        section_id: sectionId,
        question_text: 'What is your favorite color?',
        question_type: 'text',
        is_required: false,
        order_index: 0
      };

      const response = await request(app)
        .post('/api/v1/surveys/questions')
        .send(questionData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.question_text).toBe(questionData.question_text);
      expect(response.body.data.question_type).toBe(questionData.question_type);
    });
  });

  describe('Error Handling', () => {
    test('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/v1/surveys/surveys')
        .set('Content-Type', 'application/json')
        .send('{"invalid": json}')
        .expect(400);

      // The exact response depends on your error handling middleware
      expect(response.body.success).toBe(false);
    });

    test('should handle missing Content-Type', async () => {
      const response = await request(app)
        .post('/api/v1/surveys/surveys')
        .send('title=Test')
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });
});
