// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '../lib/cn';

const Label = React.forwardRef<
    React.ElementRef<typeof LabelPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
    <LabelPrimitive.Root
        ref={ref}
        className={cn(
            'text-xs font-medium leading-none text-muted-foreground select-none',
            className,
        )}
        {...props}
    />
));
Label.displayName = 'Label';

export { Label };
