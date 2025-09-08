import SurveyAnswer from '../models/survey-answers.js';

class SurveyAnswerRepository {
  async create(answerData) {
    return await SurveyAnswer.create(answerData);
  }

  async bulkCreate(answersData, options = {}) {
    return await SurveyAnswer.bulkCreate(answersData, options);
  }

  async deleteAllForResponse(responseId, options = {}) {
    return await SurveyAnswer.destroy({
      where: { response_id: responseId },
      ...options
    });
  }

  async transaction() {
    return await SurveyAnswer.sequelize.transaction();
  }

  async findById(id) {
    return await SurveyAnswer.findByPk(id);
  }

  async findAllByResponse(responseId) {
    return await SurveyAnswer.findAll({
      where: { response_id: responseId }
    });
  }

  async findAllByQuestion(questionId) {
    return await SurveyAnswer.findAll({
      where: { question_id: questionId }
    });
  }

  async update(id, answerData) {
    const answer = await SurveyAnswer.findByPk(id);
    if (!answer) return null;
    return await answer.update(answerData);
  }

  async delete(id) {
    const answer = await SurveyAnswer.findByPk(id);
    if (!answer) return false;
    await answer.destroy();
    return true;
  }
}

export default SurveyAnswerRepository;