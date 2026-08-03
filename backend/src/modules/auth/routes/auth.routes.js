const express = require('express');
const router = express.Router();
const validateRequest = require('../../../middleware/validation.middleware');
const { registerSchema } = require('../validations/auth.validation');
const authController = require('../controllers/auth.controller');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (Creator, Brand, or Admin) and their profile
 * @access  Public
 */
router.post('/register', validateRequest(registerSchema), authController.register);

module.exports = router;
