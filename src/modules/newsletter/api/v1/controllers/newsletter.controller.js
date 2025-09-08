// controllers/newsletter.controller.js
import { BaseController } from './base.controller.js';
import { newsletterService } from './../../../services/newsletter.service.js';

export class NewsletterController extends BaseController {
  constructor() {
    super(newsletterService);
  }

  // createNewsletter = async (req, res) => {
  //   try {
  //     const { id: createdBy } = req.user; // Assuming user is authenticated
  //     const newsletter = await this.service.createNewsletter(req.body, createdBy);
  //     this.formatResponse(res, newsletter, 201);
  //   } catch (error) {
  //     this.handleError(res, error);
  //   }
  // };
  createNewsletter = async (req, res) => {
  try {
    // Use authenticated user ID or fallback to default
    const createdBy = req.user?.id || '1bee1780-1ee4-4715-bd26-8817a202b343';
    
    // Validate the default UUID matches the expected format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(createdBy)) {
      throw new Error('Invalid user ID format');
    }

    const newsletter = await this.service.createNewsletter(req.body, createdBy);
    this.formatResponse(res, newsletter, 201);
  } catch (error) {
    this.handleError(res, error);
  }
};

  getNewsletter = async (req, res) => {
    try {
      const { id } = req.params;
      const newsletter = await this.service.getById(id, {
        include: ['subscribers', 'logs']
      });
      
      if (!newsletter) {
        throw { name: 'NotFoundError', message: 'Newsletter not found' };
      }
      
      this.formatResponse(res, newsletter);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateNewsletter = async (req, res) => {
    try {
      const { id } = req.params;
      const updatedNewsletter = await this.service.updateNewsletter(id, req.body);
      this.formatResponse(res, updatedNewsletter);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  deleteNewsletter = async (req, res) => {
    try {
      const { id } = req.params;
      await this.service.delete(id);
      this.formatResponse(res, { message: 'Newsletter deleted successfully' });
    } catch (error) {
      this.handleError(res, error);
    }
  };

  sendNewsletter = async (req, res) => {
    try {
      const { id } = req.params;
      const { id: senderId } = req.user;
      const result = await this.service.sendNewsletter(id, senderId);
      this.formatResponse(res, result);
    } catch (error) {
      this.handleError(res, error);
    }
  };

// newsletter.controller.js
listNewsletters = async (req, res) => {
  try {
    const { page = 1, pageSize = 10, status } = req.query;
    
    // Convert to numbers and validate
    const pageNum = Math.max(1, parseInt(page)) || 1;
    const size = Math.min(Math.max(1, parseInt(pageSize)) || 10, 100);
    
    const filter = {};
    if (status) {
      filter.status = status;
    }

    const result = await this.service.getPaginatedNewsletters(
      filter,
      pageNum,
      size
    );
    
    this.formatResponse(res, result);
  } catch (error) {
    this.handleError(res, error);
  }
};
}

export const newsletterController = new NewsletterController();