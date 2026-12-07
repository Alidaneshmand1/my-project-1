
import { create } from "zustand";

const cartStore = create((set) => ({
  cart: [],
addToCart: (product) => {
  set((state) => {
    const productInCart = state.cart.find(
      (item) => item.id === product.id
    );

    if (productInCart) {
      return {
        cart: state.cart.map((item) => {
          if (item.id === product.id) {
            return {
              ...item,
              amount: item.amount + 1,
            };
          }

          return item;
        }),
      };
    }

    return {
      cart: [...state.cart, { ...product, amount: 1 }],
    };
  });
},
  removeCart: (id) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    }));
  },

increaseAmount: (id) => {
  set((state) => ({
    cart: state.cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          amount: item.amount + 1,
        };
      }

      return item;
    }),
  }));
},
decreaseAmount: (id) => {
  set((state) => ({
    cart: state.cart.map((item) => {
      if (item.id === id && item.amount > 1) {
        return {
          ...item,
          amount: item.amount - 1,
        };
      }

      return item;
    }),
  }));
},
}));

export default cartStore;
