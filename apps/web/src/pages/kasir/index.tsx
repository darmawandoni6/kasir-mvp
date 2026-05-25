import { useState } from 'react';

import Search from '@components/ui/search';
import { useStore } from '@libs/zustand';
import useItems from '@provider/items/useItems';
import type { ItemsList } from '@repo/utils/schema';

import AlertLimitedStock from './components/alert-limited-stock';
import ButtonIncrement from './components/button-increment';
import Categories from './components/categories';
import Checkout from './components/checkout';
import CheckoutDrawer from './components/checkout-drawer';
import ProductItems from './components/product-items';
import SetrukPayment from './components/setruk-payment';
import usePOS from './hooks/usePOS';
import useSearch from './hooks/useSearch';

const Kasir = () => {
  const [open, setOpen] = useState(false);
  const [alert, setAlert] = useState<ItemsList>();

  const item = useItems();
  const pos = usePOS();
  const search = useSearch(pos.list);

  const transaction = useStore(state => state.transaction);

  const handleOpenDrawer = (isOpen: boolean = true) => setOpen(isOpen);

  const createOrder = (item: ItemsList) => {
    const { checkout } = transaction;

    const quantity = checkout.get(item.id) || 0;
    const maxStock = quantity >= item.stock;

    return (
      <ButtonIncrement
        key={item.id}
        value={quantity}
        max={maxStock}
        onIncrement={val => pos.onCheckout(item.id, val)}
        onDecrement={val => pos.onCheckout(item.id, val)}
        showAlert={() => setAlert(item)}
      />
    );
  };

  const handleSetruk = () => {
    handleOpenDrawer(false);
    item.fetchData(true);
  };

  return (
    <div className="flex h-full flex-1 flex-col gap-4">
      <Search
        placeholder="Cari nama produk..."
        onChange={e => search.filter({ q: e.target.value, category: search.category })}
      />
      <Categories onFilter={val => search.filter({ q: search.text, category: val })} />
      <div className="-mx-4 flex flex-1 flex-col overflow-hidden">
        <ProductItems data={search.items} footer={createOrder} />
        <Checkout onOpen={handleOpenDrawer} />
      </div>

      <CheckoutDrawer open={open} onOpenChange={() => handleOpenDrawer(false)} updateProduct={createOrder} />
      <AlertLimitedStock open={!!alert} item={alert} onOpenChange={() => setAlert(undefined)} />
      <SetrukPayment onOpenChange={handleSetruk} />
    </div>
  );
};

export default Kasir;
