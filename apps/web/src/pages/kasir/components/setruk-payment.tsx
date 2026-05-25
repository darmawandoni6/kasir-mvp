import { type FC, useMemo } from 'react';

import { Button } from '@components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@components/ui/dialog';
import useAPI from '@hooks/useAPI';
import { formatDateTimeID } from '@libs/date';
import { number } from '@libs/number';
import { useStore } from '@libs/zustand';
import { paymentSetrukObjectSchema } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

import { PAYMENT_METHOD } from '../constants';

interface Props {
  onOpenChange: VoidFunction;
}
const SetrukPayment: FC<Props> = ({ onOpenChange }) => {
  const store = useStore(state => state.store);
  const success = useStore(state => state.transaction.success);
  const initOrder = useStore(state => state.initOrder);

  const [state, create] = useAPI({ asyncFn: TransactionAPI.create });

  const value = useMemo(() => {
    const res = paymentSetrukObjectSchema.parse(success);
    return res;
  }, [success]);

  const handleTransaction = async () => {
    try {
      const res = await create.fetchData();
      initOrder(res);
      onOpenChange();
    } catch (error) {
      create.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <Dialog open={!!success} onOpenChange={onOpenChange}>
      <DialogHeader hidden />
      <DialogContent className="space-y-1.5 text-[#555]">
        <DialogTitle hidden />
        <section className="border-b-2 border-dashed border-[#ddd] pb-3 text-center">
          <p className="text-lg font-bold">{store.store}</p>
          <p className="mt-1 text-xs">
            {store.address}
            <br />
            {store.phone}
          </p>
        </section>
        <section className="border-b-2 border-dashed border-[#ddd] pb-3 text-xs">
          <div className="mb-3 flex justify-between">
            <p>{formatDateTimeID(value.updated_at)}</p>
            <p>{value.invoice_number}</p>
          </div>
          <div className="space-y-1">
            {value.transaction_items.map((item, i) => (
              <div key={i} className="flex justify-between">
                <p className="flex-1 capitalize">{item.item_name}</p>
                <p>{`${item.quantity} x ${number(item.selling_price).toRupiah()}`}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="border-b-2 border-dashed border-[#ddd] pb-3 text-xs">
          <div className="mb-2 flex justify-between text-sm font-bold text-black">
            <p>TOTAL</p>
            <p>{number(value.total).toRupiah()}</p>
          </div>
          <div className="space-y-1">
            {[
              { label: 'Metode Bayar', value: value.payment_type, type: value.payment_type },
              { label: 'Tunai', value: number(value.payment_receive).toRupiah(), type: PAYMENT_METHOD[0] },
              { label: 'Kembali', value: number(value.chance).toRupiah(), type: PAYMENT_METHOD[0] },
            ]
              .filter(item => item.type === value.payment_type)
              .map((item, i) => (
                <div key={i} className="flex justify-between">
                  <p className="flex-1">{item.label}</p>
                  <p>{item.value}</p>
                </div>
              ))}
          </div>
        </section>
        <p className="text-center text-xs">{store.note_struct}</p>
        <div className="grid w-full grid-cols-2 gap-2">
          <Button variant="outline" className="h-12" disabled={state.isLoading} onClick={handleTransaction}>
            Tutup
          </Button>
          <Button className="h-12" loading={state.isLoading} onClick={handleTransaction}>
            Trx Baru
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SetrukPayment;
