const { SurveyResponse } = require('../models');
const { v4: uuidv4 } = require('uuid');

class SurveyResponseService {
  async submitResponse(surveyId, responseData) {
    try {
      const response = await SurveyResponse.create({
        id: uuidv4(),
        surveyId,
        userId: responseData.userId || null,
        responses: responseData.responses,
        ipAddress: responseData.ipAddress,
        userAgent: responseData.userAgent,
        timeSpent: responseData.timeSpent,
        status: responseData.status || 'completed'
      });

      return response;
    } catch (error) {
      throw new Error(`Failed to submit survey response: ${error.message}`);
    }
  }

  async getSurveyResponses(surveyId, pagination = {}) {
    try {
      const { page = 1, limit = 10 } = pagination;
      const offset = (page - 1) * limit;

      const { count, rows } = await SurveyResponse.findAndCountAll({
        where: { surveyId },
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['completedAt', 'DESC']],
        include: [
          {
            association: 'survey',
            attributes: ['id', 'title', 'description']
          }
        ]
      });

      return {
        responses: rows,
        total: count,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(count / limit),
          totalItems: count,
          itemsPerPage: limit
        }
      };
    } catch (error) {
      throw new Error(`Failed to get survey responses: ${error.message}`);
    }
  }

  async getSurveyAnalytics(surveyId) {
    try {
      const totalResponses = await SurveyResponse.count({
        where: { surveyId }
      });

      const completedResponses = await SurveyResponse.count({
        where: { 
          surveyId,
          status: 'completed'
        }
      });

      const averageTimeSpent = await SurveyResponse.findOne({
        where: { surveyId },
        attributes: [
          [SurveyResponse.sequelize.fn('AVG', SurveyResponse.sequelize.col('timeSpent')), 'avgTime']
        ],
        raw: true
      });

      const responsesByDay = await SurveyResponse.findAll({
        where: { surveyId },
        attributes: [
          [SurveyResponse.sequelize.fn('DATE', SurveyResponse.sequelize.col('completedAt')), 'date'],
          [SurveyResponse.sequelize.fn('COUNT', SurveyResponse.sequelize.col('id')), 'count']
        ],
        group: [SurveyResponse.sequelize.fn('DATE', SurveyResponse.sequelize.col('completedAt'))],
        order: [[SurveyResponse.sequelize.fn('DATE', SurveyResponse.sequelize.col('completedAt')), 'DESC']],
        limit: 30,
        raw: true
      });

      return {
        totalResponses,
        completedResponses,
        completionRate: totalResponses > 0 ? (completedResponses / totalResponses * 100).toFixed(2) : 0,
        averageTimeSpent: averageTimeSpent?.avgTime ? Math.round(averageTimeSpent.avgTime) : 0,
        responsesByDay
      };
    } catch (error) {
      throw new Error(`Failed to get survey analytics: ${error.message}`);
    }
  }

  async getResponseById(responseId) {
    try {
      const response = await SurveyResponse.findByPk(responseId, {
        include: [
          {
            association: 'survey',
            attributes: ['id', 'title', 'description']
          }
        ]
      });

      if (!response) {
        throw new Error('Survey response not found');
      }

      return response;
    } catch (error) {
      throw new Error(`Failed to get survey response: ${error.message}`);
    }
  }
}

module.exports = new SurveyResponseService();
