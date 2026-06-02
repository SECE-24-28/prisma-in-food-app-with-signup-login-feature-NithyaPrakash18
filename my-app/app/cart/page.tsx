"use client";

import { useCart }
from "@/context/CartContext";
import{ Food } from "@/types/food";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
  } = useCart();

  return (
    <>
      <h1>Cart Page</h1>

      {cart.length === 0 && (
        <p>Cart is Empty</p>
      )}

      {cart.map((item: Food) => (
        <div key={item.food_id}>
          <h3>{item.food_name}</h3>

          <p>
            ₹{item.price}
          </p>

          <button
            onClick={() =>
              removeFromCart(
                item.food_id
              )
            }
          >
            Remove
          </button>

          <hr />
        </div>
      ))}
    </>
  );
}