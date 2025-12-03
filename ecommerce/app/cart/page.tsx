"use client";

import { useState } from "react";
import { products } from "../product-data";
import Link from "next/link";

export default function CartPage() {
  const [cartId, setCartId] = useState(["123", "456"]);
  const cartProducts = cartId.map((id) => products.find((p) => p.id === id)!);
  return (
    <>
      <h1>Cart Page</h1>
      {cartProducts.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartProducts.map((p) => (
          <Link key={p.id} href={"/products/" + p.id}>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </Link>
        ))
      )}
    </>
  );
}
