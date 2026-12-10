import { create } from 'zustand';

/** Order state. The cart and customer details are added by the order-form epic; search lives here for now. */
interface OrderState {
  query: string;
  setQuery: (query: string) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
}));
