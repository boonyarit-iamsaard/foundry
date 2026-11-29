import type { VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { cn } from '@/common/helpers/cn';

const buttonVariants = cva(
  "font-display ease-lift aria-invalid:border-destructive inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm text-[0.9375rem] font-bold tracking-[0.08em] whitespace-nowrap uppercase transition-[background-color,color,translate] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:bg-primary/88 active:translate-y-px',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border-foreground hover:bg-foreground hover:text-background border-2 bg-transparent',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/70',
        tape: 'bg-tape text-tape-ink hover:bg-tape/85 active:translate-y-px',
        ghost: 'hover:bg-foreground/8',
        link: 'tape-link text-foreground h-auto px-0',
      },
      size: {
        default: 'h-10 px-4 has-[>svg]:px-3.5',
        sm: 'h-8 gap-1.5 px-3 text-[0.8125rem] has-[>svg]:px-2.5',
        lg: 'h-12 px-6 has-[>svg]:px-5',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
