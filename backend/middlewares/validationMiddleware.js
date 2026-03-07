const validate = (schema) => async (req, res, next) => {
  try {
    const parsedData = await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    // Optional: override req fields with parsed (sanitized) data
    req.body = parsedData.body;
    req.query = parsedData.query;
    req.params = parsedData.params;
    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.errors
    });
  }
};

module.exports = validate;
