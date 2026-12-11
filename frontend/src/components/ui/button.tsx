import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary';
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        variant === 'primary' &&
          'rounded-xl bg-slate-900 py-3 font-medium text-white transition hover:opacity-90 disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
});

export default Button;
