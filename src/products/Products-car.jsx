import { faDove } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import "./Car";
import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { CartContext } from "../Cart management/Cart-management";
import axios from "axios";
import cartStore from "../store/cart-store";
async function getData() {
  const response = await axios("http://localhost:3000/products");
  return response.data;
}
function ProductsCar(props) {
const { data, isPending, isError } = useQuery({
  queryKey: ["products"],
  queryFn: getData,
});

const addToCart = cartStore((state) => state.addToCart);
const cart = cartStore((state) => state.cart);

console.log(cart);
  if(isPending) return <div>loading</div>
if (isError) {
  return <div>error</div>
}
  
  
  
  const filteredProducts = data.filter((data) => {
    return data.name
      .toLowerCase()
      .includes(props.searchipmort.toLowerCase());
  });
  console.log("Search:", props.searchipmort);
console.log("Products:", data); 

return (
    <div className="div-all-card">
      {filteredProducts.map((product) => {
        return (
          <div key={product.id} className="style-products-card">
            <img
              src={product.image}
              className="img-products-card"
              alt="..."
            />
            <div className="card-body">
              <h1 className="card-text-top">{product.name}</h1>
              <p className="filter">food</p>
              <p href="#" className="price-text">
                {product.price}
              </p>
              <button  onClick={() => addToCart(product)} className="Add-to-cart">Add to cart</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProductsCar;
