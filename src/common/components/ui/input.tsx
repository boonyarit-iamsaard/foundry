import type * as React from 'react';

import { cn } from '@/common/helpers/cn';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'border-input bg-plate text-foreground placeholder:text-muted-foreground hover:border-foreground/70 focus-visible:border-foreground aria-invalid:border-destructive flex h-11 w-full min-w-0 rounded-sm border-2 px-3 py-2 text-base transition-[border-color] duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
