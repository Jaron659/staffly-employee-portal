const NAME_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;
const PHONE_REGEX = /^(?:\+91)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validateField = (name, value) => {
  const raw = value === undefined || value === null ? '' : String(value);
  const trimmed = raw.trim();

  switch (name) {
    case 'firstName': {
      if (!trimmed) return 'First name is required';
      if (trimmed.length < 2 || trimmed.length > 50) {
        return 'First name must be between 2 and 50 characters';
      }
      if (!NAME_REGEX.test(trimmed)) {
        return 'First name must contain letters and spaces only';
      }
      return '';
    }

    case 'lastName': {
      if (!trimmed) return 'Last name is required';
      if (trimmed.length < 1 || trimmed.length > 50) {
        return 'Last name must be between 1 and 50 characters';
      }
      if (!NAME_REGEX.test(trimmed)) {
        return 'Last name must contain letters and spaces only';
      }
      return '';
    }

    case 'age': {
      if (!trimmed) return 'Age is required';
      if (!/^\d+$/.test(trimmed)) {
        return 'Age must be a whole number';
      }
      const num = Number(trimmed);
      if (!Number.isInteger(num) || num < 18 || num > 65) {
        return 'Age must be between 18 and 65';
      }
      return '';
    }

    case 'gender': {
      if (!trimmed) return 'Gender is required';
      if (!['Male', 'Female', 'Other'].includes(trimmed)) {
        return 'Gender must be Male, Female, or Other';
      }
      return '';
    }

    case 'phoneNumber': {
      if (!trimmed) return 'Phone number is required';
      if (!PHONE_REGEX.test(trimmed)) {
        return 'Enter a valid 10-digit Indian mobile number starting with 6-9 (optional +91 prefix)';
      }
      return '';
    }

    case 'email': {
      if (!trimmed) return 'Email is required';
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Please enter a valid email address';
      }
      return '';
    }

    case 'password': {
      if (!raw) return 'Password is required';
      if (raw.length < 8) return 'Password must be at least 8 characters long';
      if (!/[A-Z]/.test(raw)) return 'Password must contain at least 1 uppercase letter';
      if (!/[a-z]/.test(raw)) return 'Password must contain at least 1 lowercase letter';
      if (!/\d/.test(raw)) return 'Password must contain at least 1 number';
      if (!/[^A-Za-z0-9\s]/.test(raw)) {
        return 'Password must contain at least 1 special character';
      }
      return '';
    }

    default:
      return '';
  }
};

export const validateRegistrationForm = (formData) => {
  const fields = [
    'firstName',
    'lastName',
    'age',
    'gender',
    'phoneNumber',
    'email',
    'password',
  ];
  const errors = {};

  fields.forEach((field) => {
    const error = validateField(field, formData[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
};

export const validateLoginForm = (formData) => {
  const errors = {};
  const emailError = validateField('email', formData.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

export const getPasswordChecks = (password = '') => [
  { label: 'At least 8 characters', met: password.length >= 8 },
  { label: '1 uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
  { label: '1 lowercase letter (a-z)', met: /[a-z]/.test(password) },
  { label: '1 number (0-9)', met: /\d/.test(password) },
  { label: '1 special character (!@#$...)', met: /[^A-Za-z0-9\s]/.test(password) },
];
