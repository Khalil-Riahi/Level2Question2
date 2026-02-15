const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const userController = require('../controllers/userController');

// Signup route
router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/families', authController.getAllFamilies);



module.exports = router;
