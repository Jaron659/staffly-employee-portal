const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const {
  registerValidationRules,
  loginValidationRules,
  handleValidationErrors,
} = require('../middleware/validators');

const router = express.Router();

router.post('/register', registerValidationRules, handleValidationErrors, register);
router.post('/login', loginValidationRules, handleValidationErrors, login);
router.post('/logout', logout);

module.exports = router;
