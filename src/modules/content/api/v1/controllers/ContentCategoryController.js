// src/modules/content/controllers/ContentCategoryController.js
import ContentCategoryService from './../../../services/ContentCategoryService.js';
import ApiError from "./../../../../../../errors/ApiError.js";
import { validateCategory } from '../../validators/contentValidators.js';

class ContentCategoryController {
  constructor() {
    this.service = new ContentCategoryService();

    // Arrow functions automatically bind `this`
    this.create = async (req, res, next) => {
      try {
        const { error, value } = validateCategory(req.body);
        if (error) throw ApiError.badRequest('Validation Error', error.details);

        const category = await this.service.createCategory(value);
        res.status(201).json({
          success: true,
          data: category,
        });
      } catch (err) {
        next(err);
      }
    };

    this.getHierarchy = async (req, res, next) => {
      try {
        const hierarchy = await this.service.getCategoryHierarchy();
        res.json({
          success: true,
          data: hierarchy,
        });
      } catch (err) {
        next(err);
      }
    };
  }
}

export default new ContentCategoryController();
