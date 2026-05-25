import { create } from 'zustand';

import type { CategoryList, ItemsList, SuccessPaymentSchema, TransactionSchema, UserSchema } from '@repo/utils/schema';

interface InitialState {
  store: UserSchema;
  transaction: State['transaction'];
  refresh: State['refresh'];
}
export const defState: InitialState = {
  store: {
    address: '',
    email: '',
    note_struct: '',
    phone: '',
    store: '',
    password: '',
    created_at: '',
    updated_at: '',
  },
  refresh: {
    items: false,
    category: false,
  },
  transaction: { checkout: new Map<string, number>(), order: null, success: null },
};

export interface State {
  pageLoading: boolean;
  store: UserSchema;
  items: ItemsList[];
  categories: CategoryList[];
  refresh: {
    items: boolean;
    category: boolean;
  };
  transaction: Transaction;
}

type ActionsParams = {
  [K in keyof State]: {
    key: K;
    value: State[K];
  };
}[keyof State];

interface Transaction {
  order: TransactionSchema | null;
  checkout: Map<string, number>;
  success: SuccessPaymentSchema | null;
}

interface Actions {
  setData: (params: ActionsParams) => void;
  initOrder: (payload: TransactionSchema) => void;
  setCheckout: (key: string, quantity: number) => void;
  successOrder: (payload: SuccessPaymentSchema) => void;
  onRefresh: (key: keyof State['refresh']) => void;
}

export const useStore = create<State & Actions>(set => ({
  pageLoading: false,
  store: defState.store,
  items: [],
  categories: [],
  refresh: defState.refresh,
  transaction: defState.transaction,
  initOrder: order => {
    set(state => ({
      ...state,
      transaction: {
        ...defState.transaction,
        order,
      },
    }));
  },
  setCheckout: (key, value) => {
    set(state => {
      const next = new Map(state.transaction.checkout);
      next.set(key, value);

      if (next.get(key) === 0) next.delete(key);

      return {
        ...state,
        transaction: {
          ...state.transaction,
          checkout: next,
        },
      };
    });
  },
  successOrder(payload) {
    set(state => ({
      ...state,
      transaction: {
        ...state.transaction,
        success: payload,
      },
    }));
  },
  setData: ({ key, value }: ActionsParams) => {
    set(state => {
      return {
        ...state,
        [key]: value,
      };
    });
  },
  onRefresh: key => {
    set(state => {
      return {
        ...state,
        refresh: {
          ...state.refresh,
          [key]: !state.refresh[key],
        },
      };
    });
  },
}));
