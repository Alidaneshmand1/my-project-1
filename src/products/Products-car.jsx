import { faDove } from "@fortawesome/free-solid-svg-icons";

import "./Car";
import { useState, useEffect, useRef } from "react";
import { useContext } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { CartContext } from "../Cart management/Cart-management";
import axios from "axios";
import cartStore from "../store/cart-store";
import { productsInfiniteOption } from "../query/option/option";
async function getData() {
  const response = await axios("http://localhost:3000/products");
  return response.data;
}
function ProductsCar(props) {
const {
  data,
  isPending,
  isError,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = useInfiniteQuery(productsInfiniteOption());
const observerTarget = useRef(null);
const addToCart = cartStore((state) => state.addToCart);
const cart = cartStore((state) => state.cart);
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    {
      rootMargin: "200px",
    }
  );

  if (observerTarget.current) {
    observer.observe(observerTarget.current);
  }

  return () => {
    observer.disconnect();
  };
}, [hasNextPage, isFetchingNextPage, fetchNextPage]);
console.log(cart);
  if(isPending) return <div>loading</div>
if (isError) {
  return <div>error</div>
}
  
  const products = data.pages.flat();
  console.log("Pages:", data.pages.length);
console.log("Products:", products.length);
const filteredProducts = products.filter((product) => {
  return product.name
    .toLowerCase()
    .includes(props.searchipmort.toLowerCase());
});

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
      {isFetchingNextPage && <p>Loading more products...</p>}
    
<div ref={observerTarget}></div>
    </div>
  );
}

export default ProductsCar;
