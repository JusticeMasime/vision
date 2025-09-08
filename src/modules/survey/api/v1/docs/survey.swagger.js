/**
 * @swagger
 * components:
 *   schemas:
 *     SurveyResponseCreate:
 *       type: object
 *       required:
 *         - surveyId
 *         - responses
 *       properties:
 *         surveyId:
 *           type: integer
 *           description: ID of the survey being responded to
 *           example: 1
 *         responses:
 *           type: object
 *           description: Survey responses in JSON format
 *           example:
 *             "1": "Maize"
 *             "2": "We use drip irrigation systems for water conservation"
 *             "3": 4
 *         respondentName:
 *           type: string
 *           description: Name of the respondent (optional)
 *           example: "John Doe"
 *         respondentEmail:
 *           type: string
 *           format: email
 *           description: Email of the respondent (optional)
 *           example: "john.doe@example.com"
 *         respondentPhone:
 *           type: string
 *           description: Phone number of the respondent (optional)
 *           example: "+254700000000"
 *         timeSpent:
 *           type: integer
 *           description: Time spent on survey in seconds
 *           example: 300
 *
 * /surveys/{id}/responses:
 *   post:
 *     summary: Submit a response to a survey
 *     tags: [Survey Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SurveyResponseCreate'
 *           examples:
 *             complete_response:
 *               summary: Complete survey response
 *               value:
 *                 surveyId: 1
 *                 responses:
 *                   "1": "Maize"
 *                   "2": "We use drip irrigation systems combined with rainwater harvesting"
 *                   "3": 4
 *                 respondentName: "John Doe"
 *                 respondentEmail: "john.doe@example.com"
 *                 respondentPhone: "+254700000000"
 *                 timeSpent: 420
 *             anonymous_response:
 *               summary: Anonymous survey response
 *               value:
 *                 surveyId: 1
 *                 responses:
 *                   "1": "Wheat"
 *                   "2": "Traditional irrigation methods"
 *                   "3": 3
 *                 timeSpent: 180
 *     responses:
 *       201:
 *         description: Survey response submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/SurveyResponse'
 *       400:
 *         description: Validation error or survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   get:
 *     summary: Get all responses for a survey
 *     tags: [Survey Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey ID
 *         example: 1
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [completed, partial, abandoned]
 *         description: Filter by response status
 *     responses:
 *       200:
 *         description: Survey responses retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/PaginatedResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/SurveyResponse'
 *       404:
 *         description: Survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /surveys/{id}/analytics:
 *   get:
 *     summary: Get comprehensive analytics for a survey
 *     tags: [Survey Responses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Survey analytics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         totalResponses:
 *                           type: integer
 *                           description: Total number of responses
 *                           example: 150
 *                         completedResponses:
 *                           type: integer
 *                           description: Number of completed responses
 *                           example: 120
 *                         partialResponses:
 *                           type: integer
 *                           description: Number of partial responses
 *                           example: 25
 *                         abandonedResponses:
 *                           type: integer
 *                           description: Number of abandoned responses
 *                           example: 5
 *                         completionRate:
 *                           type: number
 *                           format: float
 *                           description: Completion rate percentage
 *                           example: 80.0
 *                         averageTimeSpent:
 *                           type: number
 *                           format: float
 *                           description: Average time spent in seconds
 *                           example: 285.5
 *                         responsesByDate:
 *                           type: array
 *                           description: Daily response counts
 *                           items:
 *                             type: object
 *                             properties:
 *                               date:
 *                                 type: string
 *                                 format: date
 *                                 example: "2024-01-15"
 *                               count:
 *                                 type: integer
 *                                 example: 12
 *                         questionAnalytics:
 *                           type: object
 *                           description: Analytics for each question
 *                           example:
 *                             "1":
 *                               question: "What is your primary crop?"
 *                               responses:
 *                                 "Maize": 45
 *                                 "Wheat": 30
 *                                 "Rice": 25
 *                             "2":
 *                               question: "Describe your irrigation methods"
 *                               responseCount: 100
 *                               averageLength: 85
 *       404:
 *         description: Survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /surveys/active:
 *   get:
 *     summary: Get all active surveys
 *     tags: [Surveys]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 10
 *         description: Maximum number of surveys to return
 *     responses:
 *       200:
 *         description: Active surveys retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Survey'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /surveys/{id}:
 *   put:
 *     summary: Update an existing survey
 *     tags: [Surveys]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SurveyCreate'
 *           examples:
 *             update_survey:
 *               summary: Update survey details
 *               value:
 *                 title: "Updated Agricultural Practices Survey 2024"
 *                 description: "An updated comprehensive survey to understand current agricultural practices in Kenya"
 *                 status: "active"
 *                 endDate: "2024-06-30T23:59:59Z"
 *     responses:
 *       200:
 *         description: Survey updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Survey'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   delete:
 *     summary: Delete a survey
 *     tags: [Surveys]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Survey deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       404:
 *         description: Survey not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /surveys/responses/{responseId}:
 *   get:
 *     summary: Get a specific survey response by ID
 *     tags: [Survey Responses]
 *     parameters:
 *       - in: path
 *         name: responseId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Survey response ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Survey response retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/SurveyResponse'
 *       404:
 *         description: Survey response not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
