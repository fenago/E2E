import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

// Card variants
export type CardVariant = 'default' | 'bordered' | 'elevated' | 'gradient-border' | 'ghost';

// Card padding options
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Card style variant */
  variant?: CardVariant;
  /** Card padding */
  padding?: CardPadding;
  /** Enable hover animation */
  hoverable?: boolean;
  /** Make card clickable (adds cursor and focus styles) */
  clickable?: boolean;
  /** Card content */
  children: ReactNode;
}

// Variant class mappings
const variantClasses: Record<CardVariant, string> = {
  default: 'card bg-base-100 shadow-lg',
  bordered: 'card-bordered',
  elevated: 'card-elevated',
  'gradient-border': 'card-gradient-border',
  ghost: 'card bg-transparent',
};

// Padding class mappings
const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Card Component
 *
 * A flexible card container with multiple variants and optional animations.
 *
 * @example
 * ```tsx
 * <Card variant="elevated" padding="md">
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *   </CardHeader>
 *   <CardBody>Card content here</CardBody>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'none',
      hoverable = false,
      clickable = false,
      children,
      className = '',
      ...props
    },
    ref
  ) => {
    const cardClasses = [
      variantClasses[variant],
      paddingClasses[padding],
      hoverable ? 'transition-shadow hover:shadow-xl' : '',
      clickable ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    if (hoverable) {
      return (
        <motion.div
          ref={ref}
          className={cardClasses}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
          tabIndex={clickable ? 0 : undefined}
          role={clickable ? 'button' : undefined}
          {...(props as HTMLMotionProps<'div'>)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={cardClasses}
        tabIndex={clickable ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/**
 * CardHeader Component
 *
 * Container for card title and actions.
 */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardHeader({ children, className = '', ...props }: CardHeaderProps) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

/**
 * CardTitle Component
 *
 * Styled title for cards.
 */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function CardTitle({ children, as: Component = 'h3', className = '', ...props }: CardTitleProps) {
  return (
    <Component className={`heading-4 ${className}`} {...props}>
      {children}
    </Component>
  );
}

/**
 * CardBody Component
 *
 * Main content area of the card. Use this for the primary card content.
 */
interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardBody({ children, className = '', ...props }: CardBodyProps) {
  return (
    <div className={`card-body ${className}`} {...props}>
      {children}
    </div>
  );
}

/**
 * CardFooter Component
 *
 * Container for card actions, typically buttons.
 */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Alignment of footer content */
  align?: 'left' | 'center' | 'right' | 'between';
}

const alignClasses = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
  between: 'justify-between',
};

export function CardFooter({ children, align = 'right', className = '', ...props }: CardFooterProps) {
  return (
    <div className={`card-actions mt-4 flex items-center ${alignClasses[align]} ${className}`} {...props}>
      {children}
    </div>
  );
}

/**
 * CardImage Component
 *
 * Image component optimized for cards with proper aspect ratio handling.
 */
interface CardImageProps extends HTMLAttributes<HTMLElement> {
  src: string;
  alt: string;
  /** Aspect ratio */
  aspect?: '16/9' | '4/3' | '1/1' | '21/9';
}

const aspectClasses = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '21/9': 'aspect-[21/9]',
};

export function CardImage({ src, alt, aspect = '16/9', className = '', ...props }: CardImageProps) {
  return (
    <figure className={`${aspectClasses[aspect]} overflow-hidden ${className}`} {...props}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </figure>
  );
}

/**
 * StatCard Component
 *
 * Pre-styled card for displaying statistics/metrics.
 */
interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: ReactNode;
  className?: string;
}

export function StatCard({ label, value, change, changeType = 'neutral', icon, className = '' }: StatCardProps) {
  const changeColors = {
    positive: 'text-success',
    negative: 'text-error',
    neutral: 'text-base-content/60',
  };

  return (
    <Card variant="default" padding="md" className={className}>
      <div className="flex items-start justify-between">
        <div>
          <p className="body-sm text-base-content/60 mb-1">{label}</p>
          <p className="text-h2 font-bold">{value}</p>
          {change && (
            <p className={`body-sm mt-1 ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

export default Card;
