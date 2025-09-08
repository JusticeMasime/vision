/**
 * @swagger
 * components:
 *   schemas:
 *     NewsletterSubscriberCreate:
 *       type: object
 *       required:
 *         - email
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           description: Subscriber email address
 *           example: "farmer@example.com"
 *         firstName:
 *           type: string
 *           description: Subscriber first name
 *           example: "John"
 *         lastName:
 *           type: string
 *           description: Subscriber last name
 *           example: "Doe"
 *         preferences:
 *           type: object
 *           description: Subscriber preferences
 *           example:
 *             frequency: "weekly"
 *             topics: ["sustainable_farming", "market_prices"]
 *             format: "html"
 *         source:
 *           type: string
 *           description: How the subscriber was acquired
 *           example: "website_signup"
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           description: Subscriber tags for segmentation
 *           example: ["farmer", "kenya", "organic"]
 *
 *     BulkSubscriberImport:
 *       type: object
 *       required:
 *         - subscribers
 *       properties:
 *         subscribers:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/NewsletterSubscriberCreate'
 *           description: Array of subscribers to import
 *           example:
 *             - email: "farmer1@example.com"
 *               firstName: "John"
 *               lastName: "Doe"
 *               tags: ["farmer", "kenya"]
 *             - email: "farmer2@example.com"
 *               firstName: "Jane"
 *               lastName: "Smith"
 *               tags: ["farmer", "organic"]
 *         source:
 *           type: string
 *           description: Source of the bulk import
 *           example: "csv_upload"
 *
 * /newsletter/subscribe:
 *   post:
 *     summary: Subscribe to newsletter
 *     tags: [Newsletter Subscribers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NewsletterSubscriberCreate'
 *           examples:
 *             basic_subscription:
 *               summary: Basic subscription
 *               value:
 *                 email: "farmer@example.com"
 *                 firstName: "John"
 *                 lastName: "Doe"
 *                 source: "website_signup"
 *             detailed_subscription:
 *               summary: Detailed subscription with preferences
 *               value:
 *                 email: "advanced.farmer@example.com"
 *                 firstName: "Jane"
 *                 lastName: "Smith"
 *                 preferences:
 *                   frequency: "weekly"
 *                   topics: ["sustainable_farming", "market_prices", "weather"]
 *                   format: "html"
 *                 source: "website_signup"
 *                 tags: ["farmer", "kenya", "organic", "premium"]
 *     responses:
 *       201:
 *         description: Subscription successful, confirmation email sent
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/NewsletterSubscriber'
 *       400:
 *         description: Validation error or email already subscribed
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
 * /newsletter/confirm/{token}:
 *   post:
 *     summary: Confirm newsletter subscription
 *     tags: [Newsletter Subscribers]
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Confirmation token from email
 *         example: "abc123def456ghi789"
 *     responses:
 *       200:
 *         description: Subscription confirmed successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/NewsletterSubscriber'
 *       400:
 *         description: Invalid or expired token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Token not found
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
 * /newsletter/unsubscribe:
 *   post:
 *     summary: Unsubscribe from newsletter
 *     tags: [Newsletter Subscribers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email address to unsubscribe
 *                 example: "farmer@example.com"
 *               reason:
 *                 type: string
 *                 description: Reason for unsubscribing (optional)
 *                 example: "Too many emails"
 *           examples:
 *             simple_unsubscribe:
 *               summary: Simple unsubscribe
 *               value:
 *                 email: "farmer@example.com"
 *             unsubscribe_with_reason:
 *               summary: Unsubscribe with reason
 *               value:
 *                 email: "farmer@example.com"
 *                 reason: "Content not relevant to my farming practices"
 *     responses:
 *       200:
 *         description: Unsubscribed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       404:
 *         description: Email not found in subscription list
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
 * /newsletter/subscribers/all:
 *   get:
 *     summary: Get all newsletter subscribers with filtering
 *     tags: [Newsletter Subscribers]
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
 *           enum: [pending, active, unsubscribed, bounced]
 *         description: Filter by subscription status
 *       - in: query
 *         name: source
 *         schema:
 *           type: string
 *         description: Filter by subscription source
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         description: Filter by tag
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by email or name
 *     responses:
 *       200:
 *         description: Subscribers retrieved successfully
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
 *                         $ref: '#/components/schemas/NewsletterSubscriber'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /newsletter/subscribers/{id}:
 *   get:
 *     summary: Get specific subscriber by ID
 *     tags: [Newsletter Subscribers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Subscriber ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Subscriber retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/NewsletterSubscriber'
 *       404:
 *         description: Subscriber not found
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
 *     summary: Update subscriber information
 *     tags: [Newsletter Subscribers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Subscriber ID
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               preferences:
 *                 type: object
 *                 example:
 *                   frequency: "monthly"
 *                   topics: ["market_prices"]
 *                   format: "text"
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["farmer", "kenya", "premium"]
 *           examples:
 *             update_preferences:
 *               summary: Update subscriber preferences
 *               value:
 *                 firstName: "John"
 *                 lastName: "Doe"
 *                 preferences:
 *                   frequency: "monthly"
 *                   topics: ["market_prices", "weather"]
 *                   format: "html"
 *                 tags: ["farmer", "kenya", "premium"]
 *     responses:
 *       200:
 *         description: Subscriber updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/NewsletterSubscriber'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Subscriber not found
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
 *     summary: Delete a subscriber
 *     tags: [Newsletter Subscribers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Subscriber ID
 *         example: 1
 *     responses:
 *       200:
 *         description: Subscriber deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       404:
 *         description: Subscriber not found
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
 * /newsletter/subscribers/bulk-import:
 *   post:
 *     summary: Bulk import subscribers
 *     tags: [Newsletter Subscribers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BulkSubscriberImport'
 *           examples:
 *             bulk_import:
 *               summary: Bulk import example
 *               value:
 *                 subscribers:
 *                   - email: "farmer1@example.com"
 *                     firstName: "John"
 *                     lastName: "Doe"
 *                     tags: ["farmer", "kenya"]
 *                   - email: "farmer2@example.com"
 *                     firstName: "Jane"
 *                     lastName: "Smith"
 *                     tags: ["farmer", "organic"]
 *                   - email: "farmer3@example.com"
 *                     firstName: "Bob"
 *                     lastName: "Johnson"
 *                     preferences:
 *                       frequency: "weekly"
 *                       topics: ["sustainable_farming"]
 *                     tags: ["farmer", "premium"]
 *                 source: "csv_upload"
 *     responses:
 *       201:
 *         description: Bulk import completed successfully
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
 *                         imported:
 *                           type: integer
 *                           description: Number of subscribers successfully imported
 *                           example: 3
 *                         skipped:
 *                           type: integer
 *                           description: Number of subscribers skipped (duplicates)
 *                           example: 0
 *                         errors:
 *                           type: array
 *                           description: List of import errors
 *                           items:
 *                             type: object
 *                             properties:
 *                               email:
 *                                 type: string
 *                                 example: "invalid-email"
 *                               error:
 *                                 type: string
 *                                 example: "Invalid email format"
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
 * /newsletter/stats/subscribers:
 *   get:
 *     summary: Get subscription statistics
 *     tags: [Newsletter Subscribers]
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [day, week, month, year]
 *           default: month
 *         description: Time period for statistics
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for custom period
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for custom period
 *     responses:
 *       200:
 *         description: Subscription statistics retrieved successfully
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
 *                         totalSubscribers:
 *                           type: integer
 *                           description: Total number of subscribers
 *                           example: 1500
 *                         activeSubscribers:
 *                           type: integer
 *                           description: Number of active subscribers
 *                           example: 1350
 *                         pendingSubscribers:
 *                           type: integer
 *                           description: Number of pending confirmations
 *                           example: 50
 *                         unsubscribedCount:
 *                           type: integer
 *                           description: Number of unsubscribed users
 *                           example: 100
 *                         growthRate:
 *                           type: number
 *                           format: float
 *                           description: Growth rate percentage
 *                           example: 15.5
 *                         subscriptionsByDate:
 *                           type: array
 *                           description: Daily subscription counts
 *                           items:
 *                             type: object
 *                             properties:
 *                               date:
 *                                 type: string
 *                                 format: date
 *                                 example: "2024-01-15"
 *                               subscriptions:
 *                                 type: integer
 *                                 example: 25
 *                               unsubscriptions:
 *                                 type: integer
 *                                 example: 3
 *                         topSources:
 *                           type: array
 *                           description: Top subscription sources
 *                           items:
 *                             type: object
 *                             properties:
 *                               source:
 *                                 type: string
 *                                 example: "website_signup"
 *                               count:
 *                                 type: integer
 *                                 example: 800
 *                         topTags:
 *                           type: array
 *                           description: Most popular tags
 *                           items:
 *                             type: object
 *                             properties:
 *                               tag:
 *                                 type: string
 *                                 example: "farmer"
 *                               count:
 *                                 type: integer
 *                                 example: 1200
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
