import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { CartContext } from "../Cart management/Cart-management";

function CartItem({ product }) {
  const { cart, removeCart, increaseAmount, decreaseAmount } =
    useContext(CartContext);

  return (
    <div className="item-cart">
      <FontAwesomeIcon
        icon={faXmark}
        className="delete"
        onClick={() => removeCart(product.id)}
      />

      <div className="add-div">
        <p className="p-add select" onClick={() => decreaseAmount(product.id)}>
          -
        </p>

        <p className="p-add red">{product.amount}</p>

        <p className="p-add select" onClick={() => increaseAmount(product.id)}>
          +
        </p>
      </div>

      <div className="name-price-cart">
        <p className="name-cart">{product.name}</p>

        <p className="price-cart">{product.price}</p>

        <p className="last-price">
          {product.amount} x {product.price} = {product.price * product.amount}
        </p>
      </div>

      <img className="img-cart" src="/src/picture/products/1.jpg" alt="" />
    </div>
  );
}

function Buy() {
  const { cart } = useContext(CartContext);
  const resultPrice = cart.reduce((result, product) => {
    return result + product.price * product.amount;
  }, 0);
  return (
    <div className="main-buy-div">
      <div className="pay-div">
        <p className="Your-cart">pay</p>
        {cart.map((product) => (
          <div className="pay-info-div" key={product.id}>
            <p className="pay-info">{product.name}</p>
            <p className="pay-info">{product.amount}</p>
            <p className="pay-info">{product.price * product.amount}</p>
          </div>
        ))}


          {" "}
          <p>{resultPrice}</p>
                <div className="div-pay-button">
        <button disabled={resultPrice === 0} className="pay-button">pay</button>
        </div>
      </div>

      <div className="cart-div">
        <p className="Your-cart">Your cart</p>

        {cart.map((product) => (
          <CartItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Buy;
