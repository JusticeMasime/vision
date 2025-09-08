import express from 'express';
import SurveyController from '../controllers/survey.controller.js';
// import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

// ========== Survey CRUD Routes ==========
// TODO: Enable authMiddleware once auth setup is complete
router.post('/', /* authMiddleware, */ SurveyController.createSurvey);
router.get('/', SurveyController.listSurveys);
router.get('/:id', SurveyController.getSurvey);
router.put('/:id', SurveyController.updateSurvey);
router.delete('/:id', SurveyController.deleteSurvey);

// ========== Section Routes ==========
router.post('/sections', SurveyController.createSection);
router.put('/:surveyId/sections/reorder', SurveyController.reorderSections);

// ========== Question Routes ==========
router.post('/questions', SurveyController.createQuestion);
router.put('/sections/:sectionId/questions/reorder', SurveyController.reorderQuestions);

// ========== Response Routes ==========
router.post('/:surveyId/responses', SurveyController.startResponse);
router.post('/responses/:responseId/submit', SurveyController.submitResponse);

// ========== Analytics Routes ==========
router.get('/:surveyId/analytics',  SurveyController.getSurveyAnalytics);
router.get('/questions/:questionId/analytics', SurveyController.getQuestionAnalytics);

export default router;