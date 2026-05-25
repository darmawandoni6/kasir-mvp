import type { FC } from 'react';

import { MdDashboard, MdMenu, MdPointOfSale, MdReceiptLong } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { cn } from '@libs/utils';

import { PATH } from '../types';

const icons = [
  {
    icon: <MdDashboard size={24} />,
    to: PATH.DASHBOARD,
  },
  {
    icon: <MdPointOfSale size={24} />,
    to: PATH.KASIR,
  },
  {
    icon: <MdReceiptLong size={24} />,
    to: PATH.HISTORY,
  },
  {
    icon: <MdMenu size={24} />,
    to: PATH.MENU,
  },
];

interface Props {
  activePage: (path: string) => boolean;
}
const Footer: FC<Props> = ({ activePage }) => {
  return (
    <footer className="bg-[#f8f9fa] p-4">
      <div className="bg-background flex items-center justify-around rounded-[100px] px-4 py-2 shadow">
        {icons.map(item => (
          <Link
            to={item.to}
            key={item.to}
            className={cn('text-light flex h-12 w-12 rounded-full', {
              ['text-primary bg-[#f0efff]']: activePage(item.to),
            })}
          >
            <span className="m-auto text-inherit">{item.icon}</span>
          </Link>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
