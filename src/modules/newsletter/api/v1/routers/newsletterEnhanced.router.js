const express = require('express');
const NewsletterController = require('../controllers/newsletter.controller');
const NewsletterSubscriberService = require('../../services/newsletterSubscriber.service');

const router = express.Router();
const newsletterController = new NewsletterController();
const newsletterSubscriberService = new NewsletterSubscriberService();

// Enhanced Newsletter Routes for Easy Postman Testing

// Basic Newsletter CRUD Operations
router.get('/', newsletterController.getAllNewsletters);
router.get('/:id', newsletterController.getNewsletterById);
router.post('/', newsletterController.createNewsletter);
router.put('/:id', newsletterController.updateNewsletter);
router.delete('/:id', newsletterController.deleteNewsletter);

// Subscriber Management Operations
router.get('/subscribers/all', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const filters = {};
    if (status) filters.status = status;
    if (search) filters.search = search;
    
    const result = await newsletterSubscriberService.getAllSubscribers(filters, { 
      page: parseInt(page), 
      limit: parseInt(limit) 
    });
    
    res.status(200).json({
      status: 'success',
      message: 'Subscribers retrieved successfully',
      data: result.subscribers,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

router.get('/subscribers/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const subscriber = await newsletterSubscriberService.getSubscriberById(id);
    
    res.status(200).json({
      status: 'success',
      message: 'Subscriber retrieved successfully',
      data: subscriber
    });
  } catch (error) {
    next(error);
  }
});

router.post('/subscribe', async (req, res, next) => {
  try {
    const subscriber = await newsletterSubscriberService.subscribe(req.body);
    
    res.status(201).json({
      status: 'success',
      message: 'Subscription successful. Please check your email to confirm.',
      data: {
        id: subscriber.id,
        email: subscriber.email,
        status: subscriber.status
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post('/confirm/:token', async (req, res, next) => {
  try {
    const { token } = req.params;
    const subscriber = await newsletterSubscriberService.confirmSubscription(token);
    
    res.status(200).json({
      status: 'success',
      message: 'Subscription confirmed successfully',
      data: {
        id: subscriber.id,
        email: subscriber.email,
        status: subscriber.status
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post('/unsubscribe', async (req, res, next) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'Email is required'
      });
    }
    
    const subscriber = await newsletterSubscriberService.unsubscribe(email);
    
    res.status(200).json({
      status: 'success',
      message: 'Unsubscribed successfully',
      data: {
        email: subscriber.email,
        status: subscriber.status
      }
    });
  } catch (error) {
    next(error);
  }
});

router.put('/subscribers/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const subscriber = await newsletterSubscriberService.updateSubscriber(id, req.body);
    
    res.status(200).json({
      status: 'success',
      message: 'Subscriber updated successfully',
      data: subscriber
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/subscribers/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await newsletterSubscriberService.deleteSubscriber(id);
    
    res.status(200).json({
      status: 'success',
      message: 'Subscriber deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Newsletter Statistics
router.get('/stats/subscribers', async (req, res, next) => {
  try {
    const stats = await newsletterSubscriberService.getSubscriptionStats();
    
    res.status(200).json({
      status: 'success',
      message: 'Subscription statistics retrieved successfully',
      data: stats
    });
  } catch (error) {
    next(error);
  }
});

// Bulk Operations
router.post('/subscribers/bulk-import', async (req, res, next) => {
  try {
    const { subscribers } = req.body;
    
    if (!Array.isArray(subscribers)) {
      return res.status(400).json({
        status: 'error',
        message: 'Subscribers must be an array'
      });
    }
    
    const results = {
      successful: [],
      failed: []
    };
    
    for (const subscriberData of subscribers) {
      try {
        const subscriber = await newsletterSubscriberService.subscribe(subscriberData);
        results.successful.push({
          email: subscriber.email,
          id: subscriber.id
        });
      } catch (error) {
        results.failed.push({
          email: subscriberData.email,
          error: error.message
        });
      }
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Bulk import completed',
      data: {
        total: subscribers.length,
        successful: results.successful.length,
        failed: results.failed.length,
        results
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
