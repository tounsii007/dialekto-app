import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
type Size = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children?: ReactNode;
  asChild?: boolean;
}

const variants: Record<Variant, string> = {
  primary:     'bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500 text-white shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/50',
  secondary:   'bg-elev border border-app text-app hover:bg-soft hover:border-strong',
  ghost:       'text-soft hover:bg-soft hover:text-app',
  outline:     'border border-strong text-app hover:bg-soft',
  destructive: 'bg-rose-500 text-white hover:bg-rose-600'
};

const sizes: Record<Size, string> = {
  sm:        'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  md:        'px-4 py-2 text-sm gap-2 rounded-xl',
  lg:        'px-6 py-3 text-sm gap-2 rounded-full',
  icon:      'w-10 h-10 rounded-xl grid place-items-center',
  'icon-sm': 'w-8 h-8 rounded-lg grid place-items-center'
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', className, loading, children, ...rest },
  ref
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : children}
    </motion.button>
  );
});
