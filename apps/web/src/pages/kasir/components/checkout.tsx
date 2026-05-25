import { type FC, useMemo } from 'react';

import { MdChevronRight } from 'react-icons/md';

import { Button } from '@components/ui/button';
import { number } from '@libs/number';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';

interface Props {
  onOpen: VoidFunction;
}
const Checkout: FC<Props> = ({ onOpen }) => {
  const checkout = useStore(state => state.transaction.checkout);
  const items = useStore(state => state.items);

  const sum = useMemo(() => {
    const sum = items.reduce(
      (acc, item) => {
        const qty = checkout.get(item.id) || 0;

        acc.qty += qty;
        acc.total += item.selling_price * qty;

        return acc;
      },
      { qty: 0, total: 0 },
    );
    return sum;
  }, [items, checkout]);

  return (
    <div
      className={cn(
        'px-4',
        'grid transition-[grid-template-rows] duration-300 ease-in-out',
        sum.qty > 0 ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      )}
    >
      <div className="overflow-hidden">
        <Button className="h-fit w-full justify-start gap-3 rounded-[100px] px-5 py-3" onClick={onOpen}>
          <div className="text-primary h-7 w-7 rounded-full bg-white text-center text-sm leading-7">{sum.qty}</div>
          <div className="flex-1 text-left font-semibold">{number(sum.total).toRupiah()}</div>
          <span className="flex items-center font-semibold text-white">
            Checkout <MdChevronRight size={20} />
          </span>
        </Button>
      </div>
    </div>
  );
};

export default Checkout;
