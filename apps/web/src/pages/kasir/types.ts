import type { State } from '@libs/zustand';
import type { PaymentType } from '@repo/utils/schema';

export interface OrderForm {
  chance: string;
  paymentReceive: string;
  paymentType: PaymentType;
  total: string;
}

export type Action =
  | { type: 'order'; payload: State['transaction']['order'] }
  | { type: 'checkout'; payload: State['transaction']['checkout'] }
  | {
      type: 'success';
      payload: {
        items: State['items'];
        success: State['transaction']['success'];
      };
    }
  | {
      type: 'items';
      payload: State['items'];
    };
