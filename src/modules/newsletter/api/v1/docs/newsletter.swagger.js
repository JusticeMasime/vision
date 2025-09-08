/**
 * @swagger
 * components:
 *   schemas:
 *     NewsletterCreate:
 *       type: object
 *       required:
 *         - subject
 *         - content
 *       properties:
 *         subject:
 *           type: string
 *           description: Newsletter subject line
 *           example: "Weekly Agricultural Updates - January 2024"
 *         content:
 *           type: string
 *           description: Newsletter content in HTML format
 *           example: "<h1>This Week in Agriculture</h1><p>Latest updates from the field including new sustainable farming techniques and market prices...</p>"
 *         plainTextContent:
 *           type: string
 *           description: Plain text version of the content
 *           example: "This Week in Agriculture\n\nLatest updates from the field including new sustainable farming techniques and market prices..."
 *         status:
 *           type: string
 *           enum: [draft, scheduled, sent]
 *           description: Newsletter status
 *           example: "draft"
 *         scheduledAt:
 *           type: string
 *           format: date-time
 *           description: Scheduled send time
 *           example: "2024-01-15T09:00:00Z"
 *
 * /newsletter:
 *   get:
 *     summary: Get all newsletters with pagination and filtering
 *     tags: [Newsletter]
 *     parameters:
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
 *           enum: [draft, scheduled, sent]
 *         description: Filter by newsletter status
 *     responses:
 *       200:
 *         description: Newsletters retrieved successfully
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
 *                         $ref: '#/components/schemas/Newsletter'
 *       400:
 *         description: Bad request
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
 *   post:
 *     summary: Create a new newsletter
 *     tags: [Newsletter]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewsletterCreate'
 *           examples:
 *             weekly_newsletter:
 *               summary: Weekly newsletter
 *               value:
 *                 subject: "Weekly Agricultural Updates - January 2024"
 *                 content: "<h1>This Week in Agriculture</h1><p>Latest updates from the field including new sustainable farming techniques, market prices, and weather forecasts for the upcoming week.</p><h2>Featured Articles</h2><ul><li>Sustainable Farming Practices in Kenya</li><li>Market Price Analysis</li><li>Weather Forecast</li></ul>"
 *                 plainTextContent: "This Week in Agriculture\n\nLatest updates from the field including new sustainable farming techniques, market prices, and weather forecasts for the upcoming week.\n\nFeatured Articles:\n- Sustainable Farming Practices in Kenya\n- Market Price Analysis\n- Weather Forecast"
 *                 status: "draft"
 *             scheduled_newsletter:
 *               summary: Scheduled newsletter
 *               value:
 *                 subject: "Monthly Market Report - January 2024"
 *                 content: "<h1>Monthly Market Report</h1><p>Comprehensive market analysis and price trends for agricultural products...</p>"
 *                 status: "scheduled"
 *                 scheduledAt: "2024-01-31T09:00:00Z"
 *     responses:
 *       201:
 *         description: Newsletter created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Newsletter'
 *       400:
 *         description: Validation error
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
 * /newsletter/{id}:
 *   get:
 *     summary: Get specific newsletter by ID
 *     tags: [Newsletter]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Newsletter ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Newsletter retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Newsletter'
 *       404:
 *         description: Newsletter not found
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
 *   put:
 *     summary: Update existing newsletter
 *     tags: [Newsletter]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Newsletter ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewsletterCreate'
 *           examples:
 *             update_newsletter:
 *               summary: Update newsletter
 *               value:
 *                 subject: "Updated: Weekly Agricultural Updates - January 2024"
 *                 content: "<h1>Updated This Week in Agriculture</h1><p>Latest updates with additional information...</p>"
 *                 status: "draft"
 *     responses:
 *       200:
 *         description: Newsletter updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Newsletter'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Newsletter not found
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
 *     summary: Delete a newsletter
 *     tags: [Newsletter]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Newsletter ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Newsletter deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       400:
 *         description: Cannot delete sent newsletter
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Newsletter not found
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
