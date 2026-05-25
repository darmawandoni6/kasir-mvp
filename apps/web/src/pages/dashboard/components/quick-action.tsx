import { useEffect } from 'react';

import { MdAssessment, MdInventory, MdPointOfSale } from 'react-icons/md';
import { Link } from 'react-router-dom';

import { PATH } from '@components/layout/types';
import { Card, CardContent } from '@components/ui/card';

const QuickAction = () => {
  useEffect(() => {
    console.log('QuickAction');
  }, []);
  return (
    <div className="space-y-2">
      <h3 className="text-base font-bold">Aksi Cepat</h3>
      <section className="grid grid-cols-3 gap-3">
        {[
          {
            icon: <MdPointOfSale className="text-primary m-auto" size={28} />,
            label: 'Kasir Baru',
            to: PATH.KASIR,
          },
          {
            icon: <MdInventory className="text-primary m-auto" size={28} />,
            label: 'Kelola Item',
            to: PATH.PRODUCT_LIST,
          },
          {
            icon: <MdAssessment className="text-primary m-auto" size={28} />,
            label: 'Laporan',
            to: PATH.SALES_REPORT,
          },
        ].map(item => (
          <Link to={item.to} key={item.to}>
            <Card className="flex px-2 py-4">
              <CardContent className="m-auto flex flex-col gap-2 p-0">
                {item.icon}
                <span className="text-xs font-medium">{item.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
};

export default QuickAction;
