import { forwardRef } from 'react';

/**
 * Shared Button component supporting primary, secondary, and nav-logout variants,
 * forwarded ref (for dialog focus management), disabled state, and inline loading spinner.
 */
const Button = forwardRef(
  (
    {
      children,
      type = 'button',
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled = false,
      onClick,
      className = '',
      ...rest
    },
    ref
  ) => {
    const variantClass =
      variant === 'secondary'
        ? 'btn-secondary'
        : variant === 'nav-logout'
        ? 'btn-nav-logout'
        : 'btn-primary';

    const sizeClass = size === 'sm' ? 'btn-sm' : '';
    const widthClass = fullWidth ? 'btn-full' : '';

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        className={`btn ${variantClass} ${sizeClass} ${widthClass} ${className}`.trim()}
        {...rest}
      >
        {loading && <span className="btn-spinner" aria-hidden="true" />}
        <span>{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
