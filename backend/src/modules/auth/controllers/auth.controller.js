const authService = require('../services/auth.service');
const { successResponse } = require('../../../utils/apiResponse');

/**
 * Register a new user and corresponding profile.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware function.
 */
const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    return successResponse(res, 201, 'User registered successfully.', { user });
  } catch (error) {
    next(error); // Delegated to global error handler
  }
};

module.exports = {
  register
};
