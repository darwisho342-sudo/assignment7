import { create } from 'zustand';

const STORAGE_KEY = 'app_cart';

function loadItems() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(value)) return [];
    return value.filter((item) =>
      item && Number.isInteger(item.id) && item.id > 0 &&
      typeof item.title === 'string' && Number.isFinite(item.price) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export const useCartStore = create((set) => ({
  items: loadItems(),
  addItem: (product) => set((state) => {
    const existing = state.items.find((item) => item.id === product.id);
    if (existing) {
      return { items: state.items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ) };
    }
    const { id, title, price } = product;
    return { items: [...state.items, { id, title, price, quantity: 1 }] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id),
  })),
  setQuantity: (id, quantity) => set((state) => {
    if (!Number.isFinite(quantity)) return state;
    const next = Math.floor(quantity);
    return {
      items: next < 1
        ? state.items.filter((item) => item.id !== id)
        : state.items.map((item) => item.id === id ? { ...item, quantity: next } : item),
    };
  }),
  clear: () => set({ items: [] }),
}));

// Persist outside React whenever the items reference changes.
useCartStore.subscribe((state, previous) => {
  if (state.items === previous.items) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  } catch {
    // Storage can be unavailable in some browser settings.
  }
});

