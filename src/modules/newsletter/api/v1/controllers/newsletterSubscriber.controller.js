// controllers/newsletterSubscriber.controller.js
import { BaseController } from './base.controller.js';
import { newsletterSubscriberService } from './../../../services/index.js';

export class NewsletterSubscriberController extends BaseController {
  constructor() {
    super(newsletterSubscriberService);
  }

  subscribe = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const subscriberData = {
        ...req.body,
        user_id: req.user?.id // Optional user ID if authenticated
      };
      
      const subscriber = await this.service.subscribeUser(newsletterId, subscriberData);
      this.formatResponse(res, subscriber, 201);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  bulkSubscribe = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const results = await this.service.bulkSubscribeUsers(newsletterId, req.body);
      this.formatResponse(res, results, 201);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  unsubscribe = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const identifier = req.user?.id || req.body.email; // Can use user ID or email
      
      await this.service.unsubscribe(identifier, newsletterId);
      this.formatResponse(res, { message: 'Unsubscribed successfully' });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getSubscriber = async (req, res) => {
    try {
      const { newsletterId, subscriberId } = req.params;
      const subscriber = await this.service.getById(subscriberId);
      
      if (!subscriber || subscriber.newsletter_id !== newsletterId) {
        throw { name: 'NotFoundError', message: 'Subscriber not found' };
      }
      
      this.formatResponse(res, subscriber);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  listSubscribers = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const { page = 1, pageSize = 20 } = req.query;
      
      const result = await this.service.getPaginated(
        { newsletter_id: newsletterId },
        parseInt(page),
        parseInt(pageSize)
      );
      
      this.formatResponse(res, {
        subscribers: result.rows,
        pagination: {
          currentPage: parseInt(page),
          pageSize: parseInt(pageSize),
          totalItems: result.count,
          totalPages: Math.ceil(result.count / parseInt(pageSize))
        }
      });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getSubscriberStats = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const stats = await this.service.getSubscriberStats(newsletterId);
      this.formatResponse(res, stats);
    } catch (error) {
      this.handleError(res, error);
    }
  };
}

export const newsletterSubscriberController = new NewsletterSubscriberController();