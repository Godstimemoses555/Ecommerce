import { create } from "zustand";

export const useDommy = create((set) => ({
  value: [],
  Cart: JSON.parse(localStorage.getItem("cart")) || [],

  // ✅ Fetch products
  Fetchdata: async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      set({ value: data });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  },

  // ✅ Add to Cart
  addToCart: (product) =>
    set((state) => {
      const existingItem = state.Cart.find((item) => item.id === product.id);
      let updatedCart;

      if (existingItem) {
        updatedCart = state.Cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...state.Cart, { ...product, quantity: 1 }];
      }

      // 🔥 Save to localStorage
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return { Cart: updatedCart };
    }),

  // ✅ Remove from Cart
  removeFromCart: (productId) =>
    set((state) => {
      const updatedCart = state.Cart.filter((item) => item.id !== productId);

      // 🔥 Update localStorage
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return { Cart: updatedCart };
    }),
}));
