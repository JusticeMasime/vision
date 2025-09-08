const validate = (schema, property = 'body') => {
  return async (req, res, next) => {
    try {
      const validatedData = await schema.validateAsync(req[property], { abortEarly: false });
      req[property] = validatedData; // Replace with validated data
      next();
    } catch (error) {
      if (error.isJoi) {
        const errors = error.details.map(detail => ({
          field: detail.path.join('.'),
          message: detail.message
        }));
        return res.status(422).json({
          success: false,
          error: 'Validation failed',
          details: errors
        });
      }
      next(error);
    }
  };
};

export default validate;