import SurveyRepository from './../repository/survey.repository.js';
import SurveySectionRepository from './../repository/survey-section.repository.js';
import SurveyQuestionRepository from './../repository/survey-question.repository.js';
import SurveyResponseRepository from './../repository/survey-response.repository.js';
import SurveyAnswerRepository from './../repository/survey-answer.repository.js';
import SurveyAnalyticsRepository from './../repository/survey-analytics.repository.js';
import validationService from './validation.service.js';

class SurveyService {
  constructor() {
    this.surveyRepo = new SurveyRepository();
    this.sectionRepo = new SurveySectionRepository();
    this.questionRepo = new SurveyQuestionRepository();
    this.responseRepo = new SurveyResponseRepository();
    this.answerRepo = new SurveyAnswerRepository();
    this.analyticsRepo = new SurveyAnalyticsRepository();
  }

  // ==================== Survey CRUD Operations ====================
  async createSurvey(surveyData) {
    const { error } = validationService.validateSurvey(surveyData);
    if (error) throw new Error(`Survey validation failed: ${error.details.map(d => d.message).join(', ')}`);

    return await this.surveyRepo.create(surveyData);
  }

  async getSurveyById(id, options = {}) {
    const includeRelations = [];
    if (options.withSections) includeRelations.push('sections');
    if (options.withQuestions) includeRelations.push({ association: 'sections', include: ['questions'] });

    return await this.surveyRepo.findById(id, {
      include: includeRelations.length ? includeRelations : undefined
    });
  }

  async updateSurvey(id, surveyData) {
    const { error } = validationService.validateSurvey(surveyData);
    if (error) throw new Error(`Survey validation failed: ${error.details.map(d => d.message).join(', ')}`);

    return await this.surveyRepo.update(id, surveyData);
  }

  async deleteSurvey(id) {
    return await this.surveyRepo.softDelete(id);
  }

  async listSurveys(filter = {}) {
    return await this.surveyRepo.findAll(filter);
  }

  // ==================== Section Operations ====================
  async createSection(sectionData) {
    const { error } = validationService.validateSurveySection(sectionData);
    if (error) throw new Error(`Section validation failed: ${error.details.map(d => d.message).join(', ')}`);

    // Verify survey exists
    const survey = await this.surveyRepo.findById(sectionData.survey_id);
    if (!survey) throw new Error('Survey not found');

    return await this.sectionRepo.create(sectionData);
  }

  async reorderSections(surveyId, newOrder) {
    // Verify all sections belong to the survey
    const sections = await this.sectionRepo.findAllBySurvey(surveyId);
    const sectionIds = sections.map(s => s.id);
    
    const invalidSections = newOrder.filter(id => !sectionIds.includes(id));
    if (invalidSections.length > 0) {
      throw new Error(`Invalid section IDs provided: ${invalidSections.join(', ')}`);
    }

    return await this.sectionRepo.reorderSections(surveyId, newOrder);
  }

  // ==================== Question Operations ====================
  async createQuestion(questionData) {
    const { error } = validationService.validateSurveyQuestion(questionData);
    if (error) throw new Error(`Question validation failed: ${error.details.map(d => d.message).join(', ')}`);

    // Verify section exists
    const section = await this.sectionRepo.findById(questionData.section_id);
    if (!section) throw new Error('Section not found');

    return await this.questionRepo.create(questionData);
  }

  async reorderQuestions(sectionId, newOrder) {
    // Verify all questions belong to the section
    const questions = await this.questionRepo.findAllBySection(sectionId);
    const questionIds = questions.map(q => q.id);
    
    const invalidQuestions = newOrder.filter(id => !questionIds.includes(id));
    if (invalidQuestions.length > 0) {
      throw new Error(`Invalid question IDs provided: ${invalidQuestions.join(', ')}`);
    }

    return await this.questionRepo.reorderQuestions(sectionId, newOrder);
  }

  // ==================== Response Operations ====================
  async startSurveyResponse(surveyId, userId = null, sessionData = {}) {
    const responseData = {
      survey_id: surveyId,
      user_id: userId,
      ...sessionData,
      status: 'started'
    };

    const { error } = validationService.validateSurveyResponse(responseData);
    if (error) throw new Error(`Response validation failed: ${error.details.map(d => d.message).join(', ')}`);

    // Check if user already completed this survey
    if (userId) {
      const existingResponse = await this.responseRepo.findByUserAndSurvey(userId, surveyId);
      if (existingResponse && existingResponse.status === 'completed') {
        throw new Error('User has already completed this survey');
      }
    }

    return await this.responseRepo.create(responseData);
  }

  async submitSurveyResponse(responseId, answers) {
    // Validate all answers first
    for (const answer of answers) {
      const { error } = validationService.validateSurveyAnswer(answer);
      if (error) throw new Error(`Answer validation failed: ${error.details.map(d => d.message).join(', ')}`);
    }

    const response = await this.responseRepo.findById(responseId);
    if (!response) throw new Error('Response not found');
    if (response.status === 'completed') throw new Error('Response already submitted');

    // Get all questions for the survey to validate answers
    const questions = await this.questionRepo.findAllBySurvey(response.survey_id);
    const requiredQuestions = questions.filter(q => q.is_required);
    const answeredQuestionIds = answers.map(a => a.question_id);

    // Check all required questions are answered
    const missingRequired = requiredQuestions.filter(
      q => !answeredQuestionIds.includes(q.id)
    );
    if (missingRequired.length > 0) {
      throw new Error(
        `Missing answers for required questions: ${missingRequired.map(q => q.question_text).join(', ')}`
      );
    }

    // Save all answers
    const transaction = await this.answerRepo.transaction();
    try {
      // Clear previous answers if any
      await this.answerRepo.deleteAllForResponse(responseId, { transaction });

      // Add new answers
      const createdAnswers = await this.answerRepo.bulkCreate(
        answers.map(a => ({
          ...a,
          response_id: responseId
        })),
        { transaction }
      );

      // Update analytics
      for (const answer of createdAnswers) {
        await this.analyticsRepo.updateAnalytics(
          response.survey_id,
          answer.question_id,
          answer.answer_value
        );
      }

      // Mark response as completed
      await this.responseRepo.submitResponse(responseId, { transaction });

      await transaction.commit();
      return createdAnswers;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  // ==================== Analytics Operations ====================
  async getSurveyAnalytics(surveyId) {
    return await this.analyticsRepo.getSurveyAnalytics(surveyId);
  }

  async getQuestionAnalytics(questionId) {
    return await this.analyticsRepo.getQuestionAnalytics(questionId);
  }

  // ==================== Helper Methods ====================
  async validateSurveyAccess(surveyId, userId) {
    const survey = await this.surveyRepo.findById(surveyId);
    if (!survey) throw new Error('Survey not found');

    if (survey.requires_login && !userId) {
      throw new Error('Authentication required for this survey');
    }

    if (survey.status !== 'published') {
      throw new Error('Survey is not currently available');
    }

    const now = new Date();
    if (survey.start_date && now < new Date(survey.start_date)) {
      throw new Error('Survey has not started yet');
    }

    if (survey.end_date && now > new Date(survey.end_date)) {
      throw new Error('Survey has ended');
    }

    return true;
  }
}

export default new SurveyService();