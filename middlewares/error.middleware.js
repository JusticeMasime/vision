import CustomError from "../errors/custom.error.js";

export default function errorHandler(error, req, res, next) {
    const statusCode = error instanceof CustomError ? error.statusCode : 500;
    const message = error.message || 'Internal server error';

    const response = {
        error: 'error',
        message: message,
    };

    // Include stack trace in development mode
    if (process.env.NODE_ENV === 'development') {
        response.stack = error.stack;
    }

    res.status(statusCode).json(response);
};
