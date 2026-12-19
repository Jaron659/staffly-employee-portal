import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthSplitLayout from '../components/AuthSplitLayout';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  getPasswordChecks,
  validateField,
  validateRegistrationForm,
} from '../utils/validation';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

const Register = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    phoneNumber: '',
    email: '',
    password: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setServerError('');

    if (touched[name]) {
      const error = validateField(name, value);
      setFieldErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleGenderChange = (option) => {
    setFormData((prev) => ({ ...prev, gender: option }));
    setTouched((prev) => ({ ...prev, gender: true }));
    setServerError('');
    setFieldErrors((prev) => ({ ...prev, gender: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const allTouched = {
      firstName: true,
      lastName: true,
      age: true,
      gender: true,
      phoneNumber: true,
      email: true,
      password: true,
    };
    setTouched(allTouched);

    const validationErrors = validateRegistrationForm(formData);
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await api.post('/auth/register', {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        age: Number(formData.age.trim()),
        gender: formData.gender,
        phoneNumber: formData.phoneNumber.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      navigate('/login', {
        replace: true,
        state: {
          successMessage: 'Account created. Please log in.',
        },
      });
    } catch (error) {
      const responseData = error.response?.data;

      if (Array.isArray(responseData?.errors)) {
        const mappedErrors = {};
        responseData.errors.forEach((err) => {
          if (err.field && !mappedErrors[err.field]) {
            mappedErrors[err.field] = err.message;
          }
        });
        setFieldErrors((prev) => ({ ...prev, ...mappedErrors }));
      }

      setServerError(
        responseData?.message || 'Unable to complete registration. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const passwordChecks = getPasswordChecks(formData.password);

  return (
    <AuthSplitLayout>
      <div className="auth-header">
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-subtitle">
          Enter your personal details to join the Staffly workspace.
        </p>
      </div>

      {serverError && (
        <div className="alert alert-error" role="alert">
          <svg
            className="field-error-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="auth-form">
        <div className="form-grid-two">
          <FormInput
            label="First Name"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. Aarav"
            error={fieldErrors.firstName}
            required
            autoComplete="given-name"
            disabled={isSubmitting}
          />

          <FormInput
            label="Last Name"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. Sharma"
            error={fieldErrors.lastName}
            required
            autoComplete="family-name"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-grid-two">
          <FormInput
            label="Age"
            name="age"
            type="number"
            min={18}
            max={65}
            value={formData.age}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="18 - 65"
            error={fieldErrors.age}
            required
            disabled={isSubmitting}
          />

          <div className={`form-group ${fieldErrors.gender ? 'has-error' : ''}`}>
            <span className="form-label" id="gender-group-label">
              Gender
              <span className="required-mark" aria-hidden="true">
                *
              </span>
            </span>
            <div
              className="radio-group"
              role="radiogroup"
              aria-labelledby="gender-group-label"
            >
              {GENDER_OPTIONS.map((option) => {
                const isSelected = formData.gender === option;
                return (
                  <label
                    key={option}
                    className={`radio-pill ${isSelected ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={isSelected}
                      onChange={() => handleGenderChange(option)}
                      disabled={isSubmitting}
                    />
                    {isSelected && <span className="pill-amber-dot" aria-hidden="true" />}
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
            {fieldErrors.gender && (
              <p className="field-error" role="alert">
                <svg
                  className="field-error-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{fieldErrors.gender}</span>
              </p>
            )}
          </div>
        </div>

        <div className="form-grid-two">
          <FormInput
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="+919876543210"
            error={fieldErrors.phoneNumber}
            required
            autoComplete="tel"
            disabled={isSubmitting}
          />

          <FormInput
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="name@company.com"
            error={fieldErrors.email}
            required
            autoComplete="email"
            disabled={isSubmitting}
          />
        </div>

        <FormInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Create a strong password"
          error={fieldErrors.password}
          required
          autoComplete="new-password"
          disabled={isSubmitting}
        />

        <ul className="password-checklist" aria-label="Password requirements">
          {passwordChecks.map((check) => (
            <li key={check.label} className={check.met ? 'met' : ''}>
              <span className="check-dot" aria-hidden="true" />
              <span>{check.label}</span>
            </li>
          ))}
        </ul>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
        >
          {isSubmitting ? 'Creating account...' : 'Register Employee'}
        </Button>
      </form>

      <p className="auth-footer">
        Already have an account?{' '}
        <Link to="/login" className="amber-underline-link">
          Log in
        </Link>
      </p>
    </AuthSplitLayout>
  );
};

export default Register;
