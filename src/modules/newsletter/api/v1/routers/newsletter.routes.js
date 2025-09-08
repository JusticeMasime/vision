// routes/newsletter.routes.js
import express from 'express';
import { newsletterController} from './../controllers/newsletter.controller.js';
import { newsletterSubscriberController} from './../controllers/newsletterSubscriber.controller.js';
import {newsletterLogController} from "./../controllers/newsletterLog.controller.js";
// import { authenticate } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Newsletter routes
router.post('/', newsletterController.createNewsletter);
router.get('/', newsletterController.listNewsletters);
router.get('/:id', newsletterController.getNewsletter);
router.put('/:id', newsletterController.updateNewsletter);
router.delete('/:id', newsletterController.deleteNewsletter);
router.post('/:id/send', newsletterController.sendNewsletter);

// Subscriber routes
router.post('/:newsletterId/subscribers', newsletterSubscriberController.subscribe);
router.post('/:newsletterId/subscribers/bulk',newsletterSubscriberController.bulkSubscribe);
router.get('/:newsletterId/subscribers',newsletterSubscriberController.listSubscribers);
router.get('/:newsletterId/subscribers/stats', newsletterSubscriberController.getSubscriberStats);
router.get('/:newsletterId/subscribers/:subscriberId', newsletterSubscriberController.getSubscriber);
router.delete('/:newsletterId/subscribers', newsletterSubscriberController.unsubscribe);

// Log routes
router.get('/:newsletterId/logs', newsletterLogController.getNewsletterLogs);
router.get('/logs/:logId',  newsletterLogController.getLog);
router.patch('/logs/:logId', newsletterLogController.updateLogStatus);

export default router;