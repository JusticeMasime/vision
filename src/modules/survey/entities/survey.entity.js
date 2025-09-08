class SurveyEntity {
  constructor(data) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.status = data.status;
    this.is_public = data.is_public;
    this.requires_login = data.requires_login;
    this.start_date = data.start_date;
    this.end_date = data.end_date;
    this.sections = data.sections;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
    this.response_count = data.response_count;
  }

  static fromDomain(survey) {
    return new SurveyEntity({
      id: survey.id,
      title: survey.title,
      description: survey.description,
      status: survey.status,
      is_public: survey.is_public,
      requires_login: survey.requires_login,
      start_date: survey.start_date,
      end_date: survey.end_date,
      sections: survey.sections,
      created_at: survey.created_at,
      updated_at: survey.updated_at,
      response_count: survey.response_count
    });
  }

  toDomain() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      status: this.status,
      is_public: this.is_public,
      requires_login: this.requires_login,
      start_date: this.start_date,
      end_date: this.end_date,
      sections: this.sections,
      created_at: this.created_at,
      updated_at: this.updated_at,
      response_count: this.response_count
    };
  }
}

class SurveyResponseEntity {
  constructor(data) {
    this.id = data.id;
    this.survey_id = data.survey_id;
    this.session_id = data.session_id;
    this.ip_address = data.ip_address;
    this.user_agent = data.user_agent;
    this.status = data.status;
    this.started_at = data.started_at;
    this.submitted_at = data.submitted_at;
    this.answers = data.answers;
  }

  static fromDomain(response) {
    return new SurveyResponseEntity({
      id: response.id,
      survey_id: response.survey_id,
      session_id: response.session_id,
      ip_address: response.ip_address,
      user_agent: response.user_agent,
      status: response.status,
      started_at: response.started_at,
      submitted_at: response.submitted_at,
      answers: response.answers
    });
  }

  toDomain() {
    return {
      id: this.id,
      survey_id: this.survey_id,
      session_id: this.session_id,
      ip_address: this.ip_address,
      user_agent: this.user_agent,
      status: this.status,
      started_at: this.started_at,
      submitted_at: this.submitted_at,
      answers: this.answers
    };
  }
}

export {
  SurveyEntity,
  SurveyResponseEntity
};
