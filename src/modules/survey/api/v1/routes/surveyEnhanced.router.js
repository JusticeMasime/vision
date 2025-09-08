// const express = require('express');
// const SurveyController = require('../controllers/survey.controller');
// const SurveyResponseService = require('../../services/surveyResponse.service');

// const router = express.Router();
// const surveyController = new SurveyController();
// const surveyResponseService = new SurveyResponseService();

// // Enhanced Survey Routes for Easy Postman Testing

// // Basic CRUD Operations
// router.get('/', surveyController.getAllSurveys);
// router.get('/active', surveyController.getActiveSurveys);
// router.get('/:id', surveyController.getSurveyById);
// router.post('/', surveyController.createSurvey);
// router.put('/:id', surveyController.updateSurvey);
// router.delete('/:id', surveyController.deleteSurvey);

// // Survey Response Operations
// router.post('/:id/responses', async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const responseData = {
//       ...req.body,
//       ipAddress: req.ip,
//       userAgent: req.get('User-Agent')
//     };
    
//     const response = await surveyResponseService.submitResponse(id, responseData);
    
//     res.status(201).json({
//       status: 'success',
//       message: 'Survey response submitted successfully',
//       data: response
//     });
//   } catch (error) {
//     next(error);
//   }
// });

// router.get('/:id/responses', async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { page = 1, limit = 10 } = req.query;
    
//     const result = await surveyResponseService.getSurveyResponses(id, { 
//       page: parseInt(page), 
//       limit: parseInt(limit) 
//     });
    
//     res.status(200).json({
//       status: 'success',
//       message: 'Survey responses retrieved successfully',
//       data: result.responses,
//       pagination: result.pagination
//     });
//   } catch (error) {
//     next(error);
//   }
// });

// // Survey Analytics
// router.get('/:id/analytics', async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const analytics = await surveyResponseService.getSurveyAnalytics(id);
    
//     res.status(200).json({
//       status: 'success',
//       message: 'Survey analytics retrieved successfully',
//       data: analytics
//     });
//   } catch (error) {
//     next(error);
//   }
// });

// // Get specific response
// router.get('/responses/:responseId', async (req, res, next) => {
//   try {
//     const { responseId } = req.params;
//     const response = await surveyResponseService.getResponseById(responseId);
    
//     res.status(200).json({
//       status: 'success',
//       message: 'Survey response retrieved successfully',
//       data: response
//     });
//   } catch (error) {
//     next(error);
//   }
// });

// module.exports = router;
