import SurveyAnalytics from "./survey-analytics.js";
import SurveyAnswer from "./survey-answers.js";
import SurveyQuestion from "./survey-questions.js";
import SurveyResponse from "./survey-responses.js";
import SurveySection from "./survey-sections.js";
import Survey from "./surveys.js";


// Survey to Sections (One-to-Many)
Survey.hasMany(SurveySection, {
  foreignKey: 'survey_id',
  as: 'sections'
});
SurveySection.belongsTo(Survey, {
  foreignKey: 'survey_id',
  as: 'survey'
});

// Section to Questions (One-to-Many)
SurveySection.hasMany(SurveyQuestion, {
  foreignKey: 'section_id',
  as: 'questions'
});
SurveyQuestion.belongsTo(SurveySection, {
  foreignKey: 'section_id',
  as: 'section'
});

// Survey to Responses (One-to-Many)
Survey.hasMany(SurveyResponse, {
  foreignKey: 'survey_id',
  as: 'responses'
});
SurveyResponse.belongsTo(Survey, {
  foreignKey: 'survey_id',
  as: 'survey'
});

// Response to Answers (One-to-Many)
SurveyResponse.hasMany(SurveyAnswer, {
  foreignKey: 'response_id',
  as: 'answers'
});
SurveyAnswer.belongsTo(SurveyResponse, {
  foreignKey: 'response_id',
  as: 'response'
});

// Question to Answers (One-to-Many)
SurveyQuestion.hasMany(SurveyAnswer, {
  foreignKey: 'question_id',
  as: 'answers'
});
SurveyAnswer.belongsTo(SurveyQuestion, {
  foreignKey: 'question_id',
  as: 'question'
});

// Question to Analytics (One-to-Many)
SurveyQuestion.hasMany(SurveyAnalytics, {
  foreignKey: 'question_id',
  as: 'analytics'
});
SurveyAnalytics.belongsTo(SurveyQuestion, {
  foreignKey: 'question_id',
  as: 'question'
});

// Survey to Analytics (One-to-Many)
Survey.hasMany(SurveyAnalytics, {
  foreignKey: 'survey_id',
  as: 'analytics'
});
SurveyAnalytics.belongsTo(Survey, {
  foreignKey: 'survey_id',
  as: 'survey'
});

// If you have User model reference
// Survey.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });
// SurveyResponse.belongsTo(User, { foreignKey: 'user_id', as: 'user' });