const express = require('express');
const { getMe } = require('../controllers/employeeController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', authenticate, getMe);

module.exports = router;
