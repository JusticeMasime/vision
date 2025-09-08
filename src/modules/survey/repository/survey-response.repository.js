import SurveyResponse from '../models/survey-responses.js';

class SurveyResponseRepository {
  async create(responseData) {
    return await SurveyResponse.create(responseData);
  }

  async findById(id) {
    return await SurveyResponse.findByPk(id, {
      include: ['answers']
    });
  }

  async findAllBySurvey(surveyId) {
    return await SurveyResponse.findAll({
      where: { survey_id: surveyId },
      include: ['answers']
    });
  }

  async findByUserAndSurvey(userId, surveyId) {
    return await SurveyResponse.findOne({
      where: { user_id: userId, survey_id: surveyId }
    });
  }

  async submitResponse(id, options = {}) {
    const response = await SurveyResponse.findByPk(id);
    if (!response) return null;
    return await response.update({
      status: 'completed',
      submitted_at: new Date()
    }, options);
  }

  async delete(id) {
    const response = await SurveyResponse.findByPk(id);
    if (!response) return false;
    await response.destroy();
    return true;
  }
}

export default SurveyResponseRepository;