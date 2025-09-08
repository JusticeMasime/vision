import SurveySection from '../models/survey-sections.js';

class SurveySectionRepository {
  async create(sectionData) {
    return await SurveySection.create(sectionData);
  }

  async findById(id) {
    return await SurveySection.findByPk(id, {
      include: ['questions']
    });
  }

  async findAllBySurvey(surveyId) {
    return await SurveySection.findAll({
      where: { survey_id: surveyId },
      include: ['questions'],
      order: [['order_index', 'ASC']]
    });
  }

  async update(id, sectionData) {
    const section = await SurveySection.findByPk(id);
    if (!section) return null;
    return await section.update(sectionData);
  }

  async delete(id) {
    const section = await SurveySection.findByPk(id);
    if (!section) return false;
    await section.destroy();
    return true;
  }

  async reorderSections(surveyId, newOrder) {
    const transaction = await SurveySection.sequelize.transaction();
    try {
      for (const [index, sectionId] of newOrder.entries()) {
        await SurveySection.update(
          { order_index: index },
          { where: { id: sectionId, survey_id: surveyId }, transaction }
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

export default SurveySectionRepository;