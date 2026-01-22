import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';

// Input sizes
export type InputSize = 'xs' | 'sm' | 'md' | 'lg';

// Input variants
export type InputVariant = 'default' | 'bordered' | 'ghost';

interface BaseInputProps {
  /** Input label */
  label?: string;
  /** Helper text below input */
  helperText?: string;
  /** Error message (also sets error state) */
  error?: string;
  /** Icon on the left side */
  leftIcon?: ReactNode;
  /** Icon on the right side */
  rightIcon?: ReactNode;
  /** Input size variant */
  inputSize?: InputSize;
  /** Input style variant */
  variant?: InputVariant;
  /** Full width */
  fullWidth?: boolean;
}

interface InputProps extends BaseInputProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {}

// Size class mappings
const sizeClasses: Record<InputSize, string> = {
  xs: 'input-xs',
  sm: 'input-sm',
  md: '',
  lg: 'input-lg',
};

// Variant class mappings
const variantClasses: Record<InputVariant, string> = {
  default: 'input-bordered',
  bordered: 'input-bordered',
  ghost: 'input-ghost',
};

/**
 * Input Component
 *
 * A flexible text input with label, helper text, error state, and icon support.
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 *   helperText="We'll never share your email"
 * />
 *
 * <Input
 *   label="Password"
 *   type="password"
 *   error="Password is required"
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      inputSize = 'md',
      variant = 'bordered',
      fullWidth = true,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const hasError = Boolean(error);

    const inputClasses = [
      'input',
      variantClasses[variant],
      sizeClasses[inputSize],
      hasError ? 'input-error' : 'input-focus-teal',
      leftIcon ? 'pl-10' : '',
      rightIcon ? 'pr-10' : '',
      fullWidth ? 'w-full' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`form-control ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label className="label" htmlFor={inputId}>
            <span className="label-text">{label}</span>
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={inputClasses}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />

          {rightIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50">
              {rightIcon}
            </span>
          )}
        </div>

        {(error || helperText) && (
          <label className="label">
            {error ? (
              <span id={`${inputId}-error`} className="label-text-alt text-error">
                {error}
              </span>
            ) : (
              <span id={`${inputId}-helper`} className="label-text-alt">
                {helperText}
              </span>
            )}
          </label>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

/**
 * Textarea Component
 *
 * Multi-line text input with the same API as Input.
 */
interface TextareaProps extends BaseInputProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /** Number of visible rows */
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      inputSize = 'md',
      variant = 'bordered',
      fullWidth = true,
      rows = 4,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const hasError = Boolean(error);

    const textareaClasses = [
      'textarea',
      variantClasses[variant],
      hasError ? 'textarea-error' : '',
      fullWidth ? 'w-full' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={`form-control ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label className="label" htmlFor={inputId}>
            <span className="label-text">{label}</span>
          </label>
        )}

        <textarea
          ref={ref}
          id={inputId}
          className={textareaClasses}
          rows={rows}
          aria-invalid={hasError}
          aria-describedby={
            hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
          {...props}
        />

        {(error || helperText) && (
          <label className="label">
            {error ? (
              <span id={`${inputId}-error`} className="label-text-alt text-error">
                {error}
              </span>
            ) : (
              <span id={`${inputId}-helper`} className="label-text-alt">
                {helperText}
              </span>
            )}
          </label>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

/**
 * Checkbox Component
 */
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: string;
  inputSize?: InputSize;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, inputSize = 'md', className = '', ...props }, ref) => {
    const sizeClasses: Record<InputSize, string> = {
      xs: 'checkbox-xs',
      sm: 'checkbox-sm',
      md: '',
      lg: 'checkbox-lg',
    };

    return (
      <label className="label cursor-pointer justify-start gap-3">
        <input
          ref={ref}
          type="checkbox"
          className={`checkbox checkbox-primary ${sizeClasses[inputSize]} ${className}`}
          {...props}
        />
        <span className="label-text">{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

/**
 * Radio Component
 */
interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: string;
  inputSize?: InputSize;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, inputSize = 'md', className = '', ...props }, ref) => {
    const sizeClasses: Record<InputSize, string> = {
      xs: 'radio-xs',
      sm: 'radio-sm',
      md: '',
      lg: 'radio-lg',
    };

    return (
      <label className="label cursor-pointer justify-start gap-3">
        <input
          ref={ref}
          type="radio"
          className={`radio radio-primary ${sizeClasses[inputSize]} ${className}`}
          {...props}
        />
        <span className="label-text">{label}</span>
      </label>
    );
  }
);

Radio.displayName = 'Radio';

/**
 * RadioGroup Component
 */
interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  className?: string;
}

export function RadioGroup({ name, options, value, onChange, label, className = '' }: RadioGroupProps) {
  return (
    <div className={`form-control ${className}`}>
      {label && (
        <label className="label">
          <span className="label-text">{label}</span>
        </label>
      )}
      <div className="space-y-2">
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            disabled={option.disabled}
            onChange={() => onChange?.(option.value)}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Toggle Component
 */
interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  inputSize?: InputSize;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, inputSize = 'md', className = '', ...props }, ref) => {
    const sizeClasses: Record<InputSize, string> = {
      xs: 'toggle-xs',
      sm: 'toggle-sm',
      md: '',
      lg: 'toggle-lg',
    };

    if (label) {
      return (
        <label className="label cursor-pointer justify-start gap-3">
          <input
            ref={ref}
            type="checkbox"
            className={`toggle toggle-primary ${sizeClasses[inputSize]} ${className}`}
            {...props}
          />
          <span className="label-text">{label}</span>
        </label>
      );
    }

    return (
      <input
        ref={ref}
        type="checkbox"
        className={`toggle toggle-primary ${sizeClasses[inputSize]} ${className}`}
        {...props}
      />
    );
  }
);

Toggle.displayName = 'Toggle';

export default Input;
