import { useState } from 'react';

const BLOCKED_NUMBER_KEYS = ['e', 'E', '+', '-', '.'];

/**
 * Reusable form input component with label, coral required indicator,
 * numeric input guards (no wheel changes or non-integer characters),
 * password visibility toggle, and accessible inline validation feedback.
 */
const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = false,
  autoComplete,
  min,
  max,
  hint,
  disabled = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';
  const isNumberField = type === 'number';
  const inputType = isPasswordField ? (showPassword ? 'text' : 'password') : type;
  const inputId = `field-${name}`;
  const errorId = `${inputId}-error`;

  const handleWheel = (event) => {
    if (isNumberField) {
      event.currentTarget.blur();
    }
  };

  const handleKeyDown = (event) => {
    if (isNumberField && BLOCKED_NUMBER_KEYS.includes(event.key)) {
      event.preventDefault();
    }
  };

  return (
    <div className={`form-group ${error ? 'has-error' : ''}`}>
      <label htmlFor={inputId} className="form-label">
        {label}
        {required && (
          <span className="required-mark" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="input-wrapper">
        <input
          id={inputId}
          name={name}
          type={inputType}
          inputMode={isNumberField ? 'numeric' : undefined}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onWheel={handleWheel}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete={autoComplete}
          min={min}
          max={max}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`form-input ${isPasswordField ? 'has-toggle' : ''}`}
        />

        {isPasswordField && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {hint && !error && <p className="field-hint">{hint}</p>}

      {error && (
        <p id={errorId} className="field-error" role="alert">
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
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default FormInput;
