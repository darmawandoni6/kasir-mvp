import type { FC } from 'react';

import { matchPath, useNavigate } from 'react-router-dom';

import { cn } from '@libs/utils';

import type { MenuItem } from '../types';
import CustomButton from './custom-button';

interface Props {
  page: MenuItem;
}
const Header: FC<Props> = ({ page }) => {
  const navigate = useNavigate();

  const handleBtnRight = (path: string) => {
    const match = matchPath({ path: path, end: true }, location.pathname);

    if (page.iconRight?.type === 'add' && match) {
      navigate(location.pathname + '/add');
    } else if (page.iconRight?.type === 'refresh') {
      navigate(0);
    }
  };

  const handleButtonLeft = () => {
    if (page.iconLeft?.type === 'back') {
      navigate(-1);
    }
  };

  return (
    <section className="relative flex items-center justify-between p-5">
      <CustomButton className={cn(page.iconLeft ? 'visible' : 'invisible')} onClick={handleButtonLeft}>
        {page.iconLeft?.icon}
      </CustomButton>

      <div className="pointer-events-none absolute top-0 left-0 flex h-full w-full">
        <p className="text-mid m-auto text-lg font-bold">{page.label}</p>
      </div>
      <CustomButton onClick={() => handleBtnRight(page.path)}>{page.iconRight?.icon}</CustomButton>
    </section>
  );
};

export default Header;
