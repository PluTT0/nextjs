"use client";

import { useState } from "react";
import { products } from "@/app/product-data";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const [cartId, setCartId] = useState(["123", "456"]);
  const cartProducts = cartId.map((id) => products.find((p) => p.id === id)!);
  return (
    <>
      <div className="container">
        <h1>Cart Page</h1>
        {cartProducts.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="carts-items-wrapper flex gap-8 pt-4 pb-4 px-10 flex-wrap">
            {cartProducts.map((p) => (
              <div key={p.id} className="cart-item border p-4 rounded-lg shadow-md">
                <Link href={"/products/" + p.id}>
                  <div className="relative w-[120px] h-[120px] mb-2">
                    <Image 
                      src={'/products-image/' + p.imageUrl}
                      alt={p.name}
                      fill
                      className="object-cover rounded-lg shadow-md"
                      sizes="(max-width: 200px) 10vw, 120px"
                    />
                  </div>
                  <h3>{p.name}</h3>
                  <p>${p.price}</p>
                </Link>
              </div>
          ))}
          </div>
        )}
      </div>
    </>
  );
}
