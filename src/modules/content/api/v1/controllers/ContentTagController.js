// src/modules/content/controllers/ContentTagController.js
import ContentTagService from './../../../services/ContentTagService.js';
import ApiError from "./../../../../../../errors/ApiError.js";
import { validateTag } from '../../validators/contentValidators.js';


class ContentTagController {
  constructor() {
    this.service = new ContentTagService();
  }

  async create(req, res, next) {
    try {
      const { error, value } = validateTag(req.body);
      if (error) throw ApiError.badRequest('Validation Error', error.details);
      
      const tag = await this.service.createTag(value);
      res.status(201).json({
        success: true,
        data: tag,
      });
    } catch (err) {
      next(err);
    }
  }
}

export default new ContentTagController();