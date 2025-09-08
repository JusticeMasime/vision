class SurveyDto {
  constructor(survey) {
    this.id = survey.id;
    this.title = survey.title;
    this.description = survey.description;
    this.status = survey.status;
    this.is_public = survey.is_public;
    this.requires_login = survey.requires_login;
    this.start_date = survey.start_date;
    this.end_date = survey.end_date;
    this.sections = survey.sections?.map(section => new SurveySectionDto(section));
    this.created_at = survey.created_at;
    this.updated_at = survey.updated_at;
    this.response_count = survey.response_count || 0;
  }
}

class SurveySectionDto {
  constructor(section) {
    this.id = section.id;
    this.title = section.title;
    this.description = section.description;
    this.order_index = section.order_index;
    this.is_repeatable = section.is_repeatable;
    this.questions = section.questions?.map(question => new SurveyQuestionDto(question));
  }
}

class SurveyQuestionDto {
  constructor(question) {
    this.id = question.id;
    this.question_text = question.question_text;
    this.question_type = question.question_type;
    this.is_required = question.is_required;
    this.order_index = question.order_index;
    this.config = question.config;
  }
}

class SurveyResponseDto {
  constructor(response) {
    this.id = response.id;
    this.survey_id = response.survey_id;
    this.session_id = response.session_id;
    this.ip_address = response.ip_address;
    this.user_agent = response.user_agent;
    this.status = response.status;
    this.started_at = response.started_at;
    this.submitted_at = response.submitted_at;
    this.answers = response.answers?.map(answer => new SurveyAnswerDto(answer));
  }
}

class SurveyAnswerDto {
  constructor(answer) {
    this.id = answer.id;
    this.question_id = answer.question_id;
    this.answer_value = answer.answer_value;
  }
}

module.exports = {
  SurveyDto,
  SurveySectionDto,
  SurveyQuestionDto,
  SurveyResponseDto,
  SurveyAnswerDto
};
