import type { ComponentProps, FC } from 'react';

import { BeatLoader } from 'react-spinners';

import { cn } from '@libs/utils';

const PageLoader: FC<ComponentProps<'div'> & { loading?: boolean }> = ({
  className,
  children,
  loading = false,
  ...props
}) => {
  return (
    <div className={cn('h-full flex-1', className)} {...props}>
      {loading ? <BeatLoader color="var(--primary)" margin={2} className="mx-auto mt-14" /> : children}
    </div>
  );
};

export default PageLoader;
