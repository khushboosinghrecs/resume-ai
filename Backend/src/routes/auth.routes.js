const express = require('express');

const authRouter = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post('/register', authController.registerUserController);

/**
 * @route POST /api/auth/login
 * @description Login a user with email and password
 * @access Public
 */ 
authRouter.post('/login', authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Logout a user by clearing the token cookie and adding the token to blacklist
 * @access Public
 */

authRouter.get('/logout', authController.logOutUserController);

/**
 * @route GET /api/auth/get-me
 * @description Get the details of the currently logged-in user
 * @access Private
 */
authRouter.get('/get-me', authMiddleware.authMiddlewareUser, authController.getMeController);

module.exports = authRouter;