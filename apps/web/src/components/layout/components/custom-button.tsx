import type { ComponentProps, FC } from 'react';

import { cn } from '@libs/utils';

const CustomButton: FC<ComponentProps<'button'>> = ({ className, ...props }) => {
  return (
    <button
      {...props}
      type="button"
      className={cn(
        'text-heading hover:bg-neutral-secondary-medium focus:red rounded-base box-border cursor-pointer border border-transparent bg-transparent p-2 text-sm leading-5 font-medium focus:outline-none',
        className,
      )}
    />
  );
};

export default CustomButton;
