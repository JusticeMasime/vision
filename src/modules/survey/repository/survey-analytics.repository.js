import SurveyAnalytics from '../models/survey-analytics.js';

class SurveyAnalyticsRepository {
  async getQuestionAnalytics(questionId) {
    return await SurveyAnalytics.findAll({
      where: { question_id: questionId },
      order: [['response_count', 'DESC']]
    });
  }

  async getSurveyAnalytics(surveyId) {
    return await SurveyAnalytics.findAll({
      where: { survey_id: surveyId },
      include: ['question'],
      order: [
        ['question_id', 'ASC'],
        ['response_count', 'DESC']
      ]
    });
  }

  async updateAnalytics(surveyId, questionId, answerValue) {
    const [analytics, created] = await SurveyAnalytics.findOrCreate({
      where: { survey_id: surveyId, question_id: questionId, answer_value: answerValue },
      defaults: { response_count: 0 }
    });

    if (!created) {
      analytics.response_count += 1;
      analytics.last_updated = new Date();
      await analytics.save();
    }

    return analytics;
  }
}

export default SurveyAnalyticsRepository;