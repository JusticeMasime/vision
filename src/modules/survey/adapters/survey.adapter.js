const { SurveyDto, SurveyResponseDto } = require('../api/dtos/survey.dto');

class SurveyAdapter {
  static toDto(survey) {
    return new SurveyDto(survey);
  }

  static toDtoList(surveys) {
    return surveys.map(survey => new SurveyDto(survey));
  }

  static responseToDto(response) {
    return new SurveyResponseDto(response);
  }

  static responsesToDtoList(responses) {
    return responses.map(response => new SurveyResponseDto(response));
  }

  static fromCreateRequest(requestData) {
    return {
      title: requestData.title,
      description: requestData.description,
      status: requestData.status || 'draft',
      is_public: requestData.is_public !== undefined ? requestData.is_public : true,
      requires_login: requestData.requires_login !== undefined ? requestData.requires_login : false,
      start_date: requestData.start_date,
      end_date: requestData.end_date,
      sections: requestData.sections || []
    };
  }

  static fromUpdateRequest(requestData) {
    const updateData = {};
    
    if (requestData.title !== undefined) updateData.title = requestData.title;
    if (requestData.description !== undefined) updateData.description = requestData.description;
    if (requestData.status !== undefined) updateData.status = requestData.status;
    if (requestData.is_public !== undefined) updateData.is_public = requestData.is_public;
    if (requestData.requires_login !== undefined) updateData.requires_login = requestData.requires_login;
    if (requestData.start_date !== undefined) updateData.start_date = requestData.start_date;
    if (requestData.end_date !== undefined) updateData.end_date = requestData.end_date;
    if (requestData.sections !== undefined) updateData.sections = requestData.sections;

    return updateData;
  }

  static fromResponseRequest(requestData) {
    return {
      answers: requestData.answers || [],
      session_id: requestData.session_id,
      ip_address: requestData.ip_address,
      user_agent: requestData.user_agent
    };
  }
}

module.exports = SurveyAdapter;
