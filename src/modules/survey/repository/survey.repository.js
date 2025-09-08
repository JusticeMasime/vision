import Survey from './../models/surveys.js';
import { BaseRepository } from './BaseRepository.js';

class SurveyRepository extends BaseRepository {
  async create(surveyData) {
    return await Survey.create(surveyData);
  }

  async findById(id) {
    return await Survey.findByPk(id, {
      include: ['sections']
    });
  }

  async findAll(filter = {}) {
    return await Survey.findAll({
      where: filter,
      include: ['sections']
    });
  }

  async update(id, surveyData) {
    const survey = await Survey.findByPk(id);
    if (!survey) return null;
    return await survey.update(surveyData);
  }

  async delete(id) {
    const survey = await Survey.findByPk(id);
    if (!survey) return false;
    await survey.destroy();
    return true;
  }

  async softDelete(id) {
    const survey = await Survey.findByPk(id);
    if (!survey) return false;
    await survey.destroy({ paranoid: true });
    return true;
  }

  async restore(id) {
    return await Survey.restore({ where: { id } });
  }
}

export default SurveyRepository;