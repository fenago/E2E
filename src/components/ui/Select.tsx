import { forwardRef, SelectHTMLAttributes, ReactNode } from 'react';

// Select sizes
export type SelectSize = 'xs' | 'sm' | 'md' | 'lg';

// Select variants
export type SelectVariant = 'default' | 'bordered' | 'ghost';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Select label */
  label?: string;
  /** Helper text below select */
  helperText?: string;
  /** Error message (also sets error state) */
  error?: string;
  /** Options to display */
  options: SelectOption[];
  /** Placeholder option text */
  placeholder?: string;
  /** Select size variant */
  selectSize?: SelectSize;
  /** Select style variant */
  variant?: SelectVariant;
  /** Full width */
  fullWidth?: boolean;
  /** Left icon */
  leftIcon?: ReactNode;
}

// Size class mappings
const sizeClasses: Record<SelectSize, string> = {
  xs: 'select-xs',
  sm: 'select-sm',
  md: '',
  lg: 'select-lg',
};

// Variant class mappings
const variantClasses: Record<SelectVariant, string> = {
  default: 'select-bordered',
  bordered: 'select-bordered',
  ghost: 'select-ghost',
};

/**
 * Select Component
 *
 * A styled select dropdown with label, helper text, and error support.
 *
 * @example
 * ```tsx
 * <Select
 *   label="Country"
 *   placeholder="Select a country"
 *   options={[
 *     { value: 'us', label: 'United States' },
 *     { value: 'uk', label: 'United Kingdom' },
 *   ]}
 * />
 * ```
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      error,
      options,
      placeholder,
      selectSize = 'md',
      variant = 'bordered',
      fullWidth = true,
      leftIcon,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const hasError = Boolean(error);

    const selectClasses = [
      'select',
      variantClasses[variant],
      sizeClasses[selectSize],
      hasError ? 'select-error' : '',
      leftIcon ? 'pl-10' : '',
      fullWidth ? 'w-full' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`form-control ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label className="label" htmlFor={selectId}>
            <span className="label-text">{label}</span>
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none z-10">
              {leftIcon}
            </span>
          )}

          <select
            ref={ref}
            id={selectId}
            className={selectClasses}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined
            }
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {(error || helperText) && (
          <label className="label">
            {error ? (
              <span id={`${selectId}-error`} className="label-text-alt text-error">
                {error}
              </span>
            ) : (
              <span id={`${selectId}-helper`} className="label-text-alt">
                {helperText}
              </span>
            )}
          </label>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

/**
 * NativeSelect Component
 *
 * A simpler select without the DaisyUI styling, for cases where you need
 * more native behavior.
 */
interface NativeSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  fullWidth?: boolean;
}

export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ label, options, placeholder, error, fullWidth = true, className = '', ...props }, ref) => {
    return (
      <div className={`form-control ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label className="label">
            <span className="label-text">{label}</span>
          </label>
        )}
        <select
          ref={ref}
          className={`
            px-4 py-2 rounded-lg border bg-base-100
            ${error ? 'border-error' : 'border-base-300'}
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
            ${fullWidth ? 'w-full' : ''}
            ${className}
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <label className="label">
            <span className="label-text-alt text-error">{error}</span>
          </label>
        )}
      </div>
    );
  }
);

NativeSelect.displayName = 'NativeSelect';

export default Select;
