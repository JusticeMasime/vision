// controllers/newsletterLog.controller.js
import { BaseController } from './base.controller.js';
import { newsletterLogService } from './../../../services/newsletterLog.service.js';

export class NewsletterLogController extends BaseController {
  constructor() {
    super(newsletterLogService);
  }

  getLog = async (req, res) => {
    try {
      const { logId } = req.params;
      const log = await this.service.getById(logId);
      
      if (!log) {
        throw { name: 'NotFoundError', message: 'Log entry not found' };
      }
      
      this.formatResponse(res, log);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  getNewsletterLogs = async (req, res) => {
    try {
      const { newsletterId } = req.params;
      const { page = 1, pageSize = 20 } = req.query;
      
      const result = await this.service.getNewsletterLogs(
        newsletterId,
        parseInt(page),
        parseInt(pageSize)
      );
      
      this.formatResponse(res, result);
    } catch (error) {
      this.handleError(res, error);
    }
  };

  updateLogStatus = async (req, res) => {
    try {
      const { logId } = req.params;
      const { status } = req.body;
      
      const updatedLog = await this.service.updateLogStatus(logId, status);
      this.formatResponse(res, updatedLog);
    } catch (error) {
      this.handleError(res, error);
    }
  };
}

export const newsletterLogController = new NewsletterLogController();