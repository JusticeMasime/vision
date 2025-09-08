

import surveyService from './../../../services/survey.service.js'

class SurveyController {
  // ========== Survey CRUD Operations ==========
  async createSurvey(req, res) {
    try {
      const survey = await surveyService.createSurvey(req.body);
      res.status(201).json({
        success: true,
        data: survey
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getSurvey(req, res) {
    try {
      const { id } = req.params;
      const options = {
        withSections: req.query.withSections === 'true',
        withQuestions: req.query.withQuestions === 'true'
      };
      
      const survey = await surveyService.getSurveyById(id, options);
      if (!survey) {
        return res.status(404).json({
          success: false,
          error: 'Survey not found'
        });
      }
      
      res.json({
        success: true,
        data: survey
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateSurvey(req, res) {
    try {
      const { id } = req.params;
      const survey = await surveyService.updateSurvey(id, req.body);
      
      if (!survey) {
        return res.status(404).json({
          success: false,
          error: 'Survey not found'
        });
      }
      
      res.json({
        success: true,
        data: survey
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteSurvey(req, res) {
    try {
      const { id } = req.params;
      const result = await surveyService.deleteSurvey(id);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: 'Survey not found'
        });
      }
      
      res.json({
        success: true,
        message: 'Survey deleted successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async listSurveys(req, res) {
    try {
      const { status, is_public } = req.query;
      const filter = {};
      
      if (status) filter.status = status;
      if (is_public) filter.is_public = is_public === 'true';
      
      const surveys = await surveyService.listSurveys(filter);
      res.json({
        success: true,
        data: surveys
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  // ========== Section Operations ==========
  async createSection(req, res) {
    try {
      const section = await surveyService.createSection(req.body);
      res.status(201).json({
        success: true,
        data: section
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async reorderSections(req, res) {
    try {
      const { surveyId } = req.params;
      const { order } = req.body;
      
      if (!Array.isArray(order)) {
        throw new Error('Order must be an array of section IDs');
      }
      
      await surveyService.reorderSections(surveyId, order);
      res.json({
        success: true,
        message: 'Sections reordered successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  // ========== Question Operations ==========
  async createQuestion(req, res) {
    try {
      const question = await surveyService.createQuestion(req.body);
      res.status(201).json({
        success: true,
        data: question
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async reorderQuestions(req, res) {
    try {
      const { sectionId } = req.params;
      const { order } = req.body;
      
      if (!Array.isArray(order)) {
        throw new Error('Order must be an array of question IDs');
      }
      
      await surveyService.reorderQuestions(sectionId, order);
      res.json({
        success: true,
        message: 'Questions reordered successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  // ========== Response Operations ==========
  async startResponse(req, res) {
    try {
      const { surveyId } = req.params;
      const userId = req.user?.id; // Assuming user is attached by auth middleware
      
      const sessionData = {
        ip_address: req.ip,
        user_agent: req.headers['user-agent']
      };
      
      const response = await surveyService.startSurveyResponse(surveyId, userId, sessionData);
      res.status(201).json({
        success: true,
        data: response
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async submitResponse(req, res) {
    try {
      const { responseId } = req.params;
      const { answers } = req.body;
      
      if (!Array.isArray(answers)) {
        throw new Error('Answers must be an array');
      }
      
      const result = await surveyService.submitSurveyResponse(responseId, answers);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  // ========== Analytics Operations ==========
  async getSurveyAnalytics(req, res) {
    try {
      const { surveyId } = req.params;
      const analytics = await surveyService.getSurveyAnalytics(surveyId);
      res.json({
        success: true,
        data: analytics
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getQuestionAnalytics(req, res) {
    try {
      const { questionId } = req.params;
      const analytics = await surveyService.getQuestionAnalytics(questionId);
      res.json({
        success: true,
        data: analytics
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}

export default new SurveyController();