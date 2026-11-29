import type * as React from 'react';

import { cn } from '@/common/helpers/cn';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input bg-plate text-foreground placeholder:text-muted-foreground hover:border-foreground/70 focus-visible:border-foreground aria-invalid:border-destructive flex field-sizing-content min-h-32 w-full rounded-sm border-2 px-3 py-2.5 text-base transition-[border-color] duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
