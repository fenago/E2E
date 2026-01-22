import { HTMLAttributes, ReactNode } from 'react';

// Badge variants
export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'neutral'
  | 'ghost'
  | 'outline'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

// Badge sizes
export type BadgeSize = 'xs' | 'sm' | 'md' | 'lg';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Badge style variant */
  variant?: BadgeVariant;
  /** Badge size */
  size?: BadgeSize;
  /** Badge content */
  children: ReactNode;
}

// Variant class mappings
const variantClasses: Record<BadgeVariant, string> = {
  default: '',
  primary: 'badge-primary',
  secondary: 'badge-secondary',
  accent: 'badge-accent',
  neutral: 'badge-neutral',
  ghost: 'badge-ghost',
  outline: 'badge-outline',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
  info: 'badge-info',
};

// Size class mappings
const sizeClasses: Record<BadgeSize, string> = {
  xs: 'badge-xs',
  sm: 'badge-sm',
  md: '',
  lg: 'badge-lg',
};

/**
 * Badge Component
 *
 * A small status indicator or label.
 *
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning" size="sm">Pending</Badge>
 * ```
 */
export function Badge({
  variant = 'default',
  size = 'md',
  children,
  className = '',
  ...props
}: BadgeProps) {
  const badgeClasses = [
    'badge',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
}

/**
 * StatusBadge Component
 *
 * A badge with a status dot indicator.
 */
interface StatusBadgeProps extends Omit<BadgeProps, 'variant' | 'children'> {
  status: 'online' | 'offline' | 'busy' | 'away' | 'success' | 'error' | 'warning';
  /** Optional custom label (defaults to status label) */
  children?: ReactNode;
}

const statusConfig: Record<StatusBadgeProps['status'], { color: string; label: string }> = {
  online: { color: 'bg-success', label: 'Online' },
  offline: { color: 'bg-base-content/30', label: 'Offline' },
  busy: { color: 'bg-error', label: 'Busy' },
  away: { color: 'bg-warning', label: 'Away' },
  success: { color: 'bg-success', label: 'Success' },
  error: { color: 'bg-error', label: 'Error' },
  warning: { color: 'bg-warning', label: 'Warning' },
};

export function StatusBadge({ status, children, className = '', ...props }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="ghost" className={`gap-2 ${className}`} {...props}>
      <span className={`w-2 h-2 rounded-full ${config.color}`} />
      {children || config.label}
    </Badge>
  );
}

/**
 * CountBadge Component
 *
 * A badge displaying a count/number, often used for notifications.
 */
interface CountBadgeProps {
  count: number;
  max?: number;
  variant?: 'primary' | 'secondary' | 'accent' | 'error';
  size?: BadgeSize;
  className?: string;
}

export function CountBadge({
  count,
  max = 99,
  variant = 'primary',
  size = 'sm',
  className = '',
}: CountBadgeProps) {
  const displayCount = count > max ? `${max}+` : count.toString();

  return (
    <Badge variant={variant} size={size} className={`min-w-[1.5rem] ${className}`}>
      {displayCount}
    </Badge>
  );
}

/**
 * PillBadge Component
 *
 * A pill-shaped badge, often used for tags or categories.
 */
interface PillBadgeProps extends BadgeProps {
  /** Optional icon on the left */
  icon?: ReactNode;
  /** Show remove button */
  removable?: boolean;
  /** Called when remove button is clicked */
  onRemove?: () => void;
}

export function PillBadge({
  icon,
  removable,
  onRemove,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: PillBadgeProps) {
  return (
    <Badge
      variant={variant}
      size={size}
      className={`gap-1 rounded-full px-3 ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 hover:bg-base-content/20 rounded-full p-0.5 transition-colors"
          aria-label="Remove"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </Badge>
  );
}

/**
 * BadgeGroup Component
 *
 * A container for grouping multiple badges together.
 */
interface BadgeGroupProps {
  children: ReactNode;
  className?: string;
}

export function BadgeGroup({ children, className = '' }: BadgeGroupProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {children}
    </div>
  );
}

export default Badge;
