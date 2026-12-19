const { body, validationResult } = require('express-validator');

const NAME_PATTERN = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const PHONE_PATTERN = /^(?:\+91)?[6-9]\d{9}$/;

/**
 * Validation rules for employee registration (POST /api/auth/register).
 */
const registerValidationRules = [
  body('firstName')
    .exists({ checkNull: true })
    .withMessage('First name is required')
    .bail()
    .isString()
    .withMessage('First name must be text')
    .trim()
    .notEmpty()
    .withMessage('First name is required')
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters')
    .bail()
    .matches(NAME_PATTERN)
    .withMessage('First name must contain letters and spaces only'),

  body('lastName')
    .exists({ checkNull: true })
    .withMessage('Last name is required')
    .bail()
    .isString()
    .withMessage('Last name must be text')
    .trim()
    .notEmpty()
    .withMessage('Last name is required')
    .bail()
    .isLength({ min: 1, max: 50 })
    .withMessage('Last name must be between 1 and 50 characters')
    .bail()
    .matches(NAME_PATTERN)
    .withMessage('Last name must contain letters and spaces only'),

  body('age')
    .custom((value) => {
      if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
        throw new Error('Age is required');
      }
      const trimmed = String(value).trim();
      if (!/^\d+$/.test(trimmed)) {
        throw new Error('Age must be an integer between 18 and 65');
      }
      const parsed = Number(trimmed);
      if (!Number.isInteger(parsed) || parsed < 18 || parsed > 65) {
        throw new Error('Age must be between 18 and 65');
      }
      return true;
    })
    .toInt(),

  body('gender')
    .exists({ checkNull: true })
    .withMessage('Gender is required')
    .bail()
    .isString()
    .withMessage('Gender must be text')
    .trim()
    .notEmpty()
    .withMessage('Gender is required')
    .bail()
    .isIn(['Male', 'Female', 'Other'])
    .withMessage('Gender must be Male, Female, or Other'),

  body('phoneNumber')
    .exists({ checkNull: true })
    .withMessage('Phone number is required')
    .bail()
    .isString()
    .withMessage('Phone number must be text')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .bail()
    .matches(PHONE_PATTERN)
    .withMessage(
      'Phone number must be a valid 10-digit Indian mobile number starting with 6-9 (optional +91 prefix)'
    ),

  body('email')
    .exists({ checkNull: true })
    .withMessage('Email is required')
    .bail()
    .isString()
    .withMessage('Email must be text')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .bail()
    .isLength({ max: 255 })
    .withMessage('Email must not exceed 255 characters')
    .customSanitizer((value) => value.toLowerCase()),

  body('password')
    .exists({ checkNull: true })
    .withMessage('Password is required')
    .bail()
    .isString()
    .withMessage('Password must be text')
    .notEmpty()
    .withMessage('Password is required')
    .bail()
    .isLength({ min: 8, max: 128 })
    .withMessage('Password must be at least 8 characters long')
    .bail()
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least 1 uppercase letter')
    .matches(/[a-z]/)
    .withMessage('Password must contain at least 1 lowercase letter')
    .matches(/\d/)
    .withMessage('Password must contain at least 1 number')
    .matches(/[^A-Za-z0-9\s]/)
    .withMessage('Password must contain at least 1 special character'),
];

/**
 * Validation rules for employee login (POST /api/auth/login).
 */
const loginValidationRules = [
  body('email')
    .exists({ checkNull: true })
    .withMessage('Email is required')
    .bail()
    .isString()
    .withMessage('Email must be text')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email address')
    .customSanitizer((value) => value.toLowerCase()),

  body('password')
    .exists({ checkNull: true })
    .withMessage('Password is required')
    .bail()
    .isString()
    .withMessage('Password must be text')
    .notEmpty()
    .withMessage('Password is required'),
];

/**
 * Express middleware that formats validation failures into a consistent 400 response.
 */
const handleValidationErrors = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors,
  });
};

module.exports = {
  registerValidationRules,
  loginValidationRules,
  handleValidationErrors,
};
