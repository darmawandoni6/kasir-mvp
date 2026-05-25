import type { FC } from 'react';

import { MdInfoOutline } from 'react-icons/md';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@components/ui/alert-dialog';
import type { ItemsList } from '@repo/utils/schema';

interface Props {
  open: boolean;
  onOpenChange: VoidFunction;
  item?: ItemsList;
}
const AlertLimitedStock: FC<Props> = ({ open, item = { name: '', stock: 0 }, onOpenChange }) => {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <MdInfoOutline size={58} />
          <AlertDialogTitle>Stok Terbatas</AlertDialogTitle>
          <AlertDialogDescription className="mb-4">
            Sisa stok <span className="capitalize">{item.name}</span> hanya {item.stock}.
          </AlertDialogDescription>
          <AlertDialogAction className="w-full" onClick={onOpenChange}>
            Mengerti
          </AlertDialogAction>
        </AlertDialogHeader>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AlertLimitedStock;
