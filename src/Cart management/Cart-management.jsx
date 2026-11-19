
import { createContext, useState } from "react";

export const CartContext = createContext();

function Cartmanagemet({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    if (cart.some((item) => item.id === product.id)) {
      return;
    }

    setCart([
      ...cart,
      {
        ...product,
        amount: 1,
      },
    ]);
  }

  function removeCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function increaseAmount(id) {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            amount: item.amount + 1,
          };
        }

        return item;
      })
    );
  }

  function decreaseAmount(id) {
    setCart(
      cart.map((item) => {
        if (item.id === id && item.amount > 1) {
          return {
            ...item,
            amount: item.amount - 1,
          };
        }

        return item;
      })
    );
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeCart,
        increaseAmount,
        decreaseAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default Cartmanagemet;
