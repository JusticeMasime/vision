// controllers/base.controller.js
export class BaseController {
  constructor(service) {
    this.service = service;
  }

  handleError(res, error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.details.map(d => d.message)
      });
    }

    if (error.name === 'NotFoundError') {
      return res.status(404).json({
        success: false,
        error: error.message
      });
    }

    console.error('Controller error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }

  formatResponse(res, data, statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      data
    });
  }
}