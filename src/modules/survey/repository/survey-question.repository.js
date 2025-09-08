import SurveyQuestion from './../models/survey-questions.js';

class SurveyQuestionRepository {
  async create(questionData) {
    return await SurveyQuestion.create(questionData);
  }

  async findById(id) {
    return await SurveyQuestion.findByPk(id);
  }

  async findAllBySection(sectionId) {
    return await SurveyQuestion.findAll({
      where: { section_id: sectionId },
      order: [['order_index', 'ASC']]
    });
  }

  async findAllBySurvey(surveyId) {
    return await SurveyQuestion.findAll({
      include: [{
        association: 'section',
        where: { survey_id: surveyId }
      }],
      order: [['section', 'order_index', 'ASC'], ['order_index', 'ASC']]
    });
  }

  async update(id, questionData) {
    const question = await SurveyQuestion.findByPk(id);
    if (!question) return null;
    return await question.update(questionData);
  }

  async delete(id) {
    const question = await SurveyQuestion.findByPk(id);
    if (!question) return false;
    await question.destroy();
    return true;
  }

  async reorderQuestions(sectionId, newOrder) {
    const transaction = await SurveyQuestion.sequelize.transaction();
    try {
      for (const [index, questionId] of newOrder.entries()) {
        await SurveyQuestion.update(
          { order_index: index },
          { where: { id: questionId, section_id: sectionId }, transaction }
        );
      }
      await transaction.commit();
      return true;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

export default SurveyQuestionRepository;