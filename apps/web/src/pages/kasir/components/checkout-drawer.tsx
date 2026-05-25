import {
  type ChangeEvent,
  type FC,
  type PropsWithChildren,
  type ReactElement,
  useEffect,
  useMemo,
  useRef,
} from 'react';

import { Controller, type SubmitHandler, useForm, useWatch } from 'react-hook-form';

import { Button } from '@components/ui/button';
import { Card, CardContent } from '@components/ui/card';
import { Drawer, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from '@components/ui/drawer';
import { Field, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import useAPI from '@hooks/useAPI';
import { number } from '@libs/number';
import { handleChange } from '@libs/on-change';
import { string } from '@libs/string';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';
import type { ItemsList, PaymentTransactionSchema } from '@repo/utils/schema';
import { TransactionAPI } from '@services/transaction/api';

import { PAYMENT_METHOD } from '../constants';
import type { OrderForm } from '../types';

interface Props {
  open: boolean;
  onOpenChange: VoidFunction;
  updateProduct: (item: ItemsList) => ReactElement;
}
const CheckoutDrawer: FC<PropsWithChildren<Props>> = ({ open, onOpenChange, updateProduct }) => {
  const refChange = useRef<HTMLSpanElement>(null);

  const checkout = useStore(state => state.transaction.checkout);
  const order = useStore(state => state.transaction.order);
  const items = useStore(state => state.items);
  const successOrder = useStore(state => state.successOrder);

  const [state, payment] = useAPI({ asyncFn: TransactionAPI.payment });

  const form = useForm<OrderForm>({
    defaultValues: {
      chance: '',
      paymentReceive: '',
      paymentType: 'CASH',
      total: '',
    },
  });

  const watch = useWatch({ control: form.control });

  const list = useMemo(() => items.filter(item => checkout.get(item.id)), [items, checkout]);
  const options = useMemo(() => {
    const sum = list.reduce(
      (acc, item) => {
        const qty = checkout.get(item.id) || 0;

        acc.qty += qty;
        acc.total += item.selling_price * qty;

        return acc;
      },
      { qty: 0, total: 0 },
    );
    return sum;
  }, [list]);

  useEffect(() => {
    if (open && options.qty === 0) {
      onOpenChange();
    }
  }, [open, options.qty]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const res = handleChange(e).toRupiah();
    const { value } = e.target;
    let innerHTML = '';
    let strToNumber = 0;
    if (refChange.current) {
      strToNumber = string(value).toNumber();

      strToNumber = strToNumber - options.total;
      innerHTML = 'Belum Pas';
      if (strToNumber >= 0) {
        innerHTML = number(strToNumber).toRupiah();
      }
      refChange.current.innerHTML = innerHTML;
    }

    return { change: innerHTML, value: res };
  };

  const selectedPayment = (type: OrderForm['paymentType']) => {
    form.setValue('paymentType', type);

    if (type !== 'CASH') {
      form.setValue('chance', '0');
      form.setValue('paymentReceive', number(options.total).toRupiah());
    }
  };
  const handleSubmit: SubmitHandler<OrderForm> = async data => {
    if (!order) return;
    try {
      const payload: PaymentTransactionSchema = {
        transaction: {
          id: order.id,
          status: order.status,
          invoice_number: order.invoice_number,
          payment_receive: string(data.paymentReceive).toNumber(),
          chance: string(data.chance).toNumber(),
          payment_type: data.paymentType,
        },
        items: items
          .filter(item => checkout.has(item.id))
          .map(item => ({
            item_id: item.id,
            item_name: item.name,
            buying_price: item.buying_price,
            quantity: checkout.get(item.id) || 0,
            selling_price: item.selling_price,
          })),
      };

      const res = await payment.fetchData(payload);
      successOrder(res);
      payment.toastMessage(`Invoice ${res.invoice_number} Success payment`);
      onOpenChange();
    } catch (error) {
      payment.toastMessage((error as Error).message, 'error');
      throw error;
    }
  };

  const handleOpenChange = () => {
    if (state.isLoading) return;
    onOpenChange();
  };

  return (
    <Drawer open={open} onOpenChange={handleOpenChange} direction="bottom">
      <DrawerContent className="m-auto max-w-120">
        <section className="relative overflow-auto py-0">
          <DrawerHeader className="sticky top-0 justify-center border-b bg-white pt-5 pb-4">
            <DrawerTitle className="text-left font-semibold">{`${number(options.qty).formatRibuan()} Item`}</DrawerTitle>
          </DrawerHeader>

          <div className="flex flex-1 flex-col gap-3 border bg-[#f8f9fa] p-4">
            <div className="w-full space-y-2">
              {list.map(item => (
                <Card key={item.id}>
                  <CardContent className="flex items-center gap-2">
                    <section className="flex-1 overflow-hidden">
                      <p className="text-dark truncate text-sm font-semibold capitalize">{item.name}</p>
                      <p className="text-dark text-xs">{`${checkout.get(item.id)} x ${number(item.selling_price).toRupiah()}`}</p>
                    </section>
                    <section className="flex w-30 shrink-0 flex-col gap-2">
                      {updateProduct(item)}
                      <p className="text-primary text-end text-sm font-bold">
                        {number(item.selling_price * (checkout.get(item.id) ?? 1)).toRupiah()}
                      </p>
                    </section>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold">Metode Pembayaran</h3>
              <section className="grid grid-cols-2 gap-4">
                {PAYMENT_METHOD.map(item => (
                  <Button
                    variant={watch.paymentType === item ? 'default' : 'outline'}
                    key={item}
                    className={cn('h-fit rounded-xl p-3.5 text-sm', {
                      ['border-primary text-primary']: watch.paymentType !== item,
                    })}
                    onClick={() => selectedPayment(item)}
                  >
                    {item}
                  </Button>
                ))}
              </section>
            </div>

            <Field>
              <FieldLabel htmlFor="input-tunai">Uang Diterima (Rp)</FieldLabel>
              <Controller
                control={form.control}
                name="paymentReceive"
                render={({ field }) => (
                  <Input
                    id={field.name}
                    type="text"
                    className="h-14 border-[#eaeaea] text-lg font-bold"
                    readOnly={watch.paymentType !== 'CASH'}
                    value={field.value}
                    onChange={e => {
                      const { change, value } = onChange(e);

                      form.setValue('chance', change);
                      field.onChange(value);
                    }}
                  />
                )}
              />
            </Field>
            {watch.paymentType === 'CASH' && (
              <div className="bg-border flex items-center justify-between rounded-lg p-3">
                <span className="text-sm font-semibold">Kembalian</span>
                <span className="text-primary text-base font-bold" ref={refChange} />
              </div>
            )}
          </div>
          <DrawerFooter className="sticky bottom-0 space-y-4 bg-white shadow-lg">
            <section className="flex items-center justify-between">
              <span className="text-mid font-semibold">Total Tagihan</span>
              <span className="text-2xl font-bold">{number(options.total).toRupiah()}</span>
            </section>
            <section className="flex gap-2">
              <Button
                variant="secondary"
                className="h-fit rounded-xl p-4 text-base"
                onClick={handleOpenChange}
                disabled={state.isLoading}
              >
                Cancel
              </Button>
              <Button
                className="h-fit flex-1 rounded-xl p-4 text-base"
                onClick={form.handleSubmit(handleSubmit)}
                loading={state.isLoading}
                disabled={!watch.paymentReceive || string(watch.chance ?? '').toNumber(-1) < 0}
              >
                Proses Pembayaran
              </Button>
            </section>
          </DrawerFooter>
        </section>
      </DrawerContent>
    </Drawer>
  );
};

export default CheckoutDrawer;
