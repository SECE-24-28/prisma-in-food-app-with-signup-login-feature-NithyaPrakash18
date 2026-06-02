"use client";

import { createContext, useContext, useState } from "react";
import { Food } from "@/types/food";

type CartContextType = {
  cart: Food[];
  addToCart: (food: Food) => void;
  removeFromCart: (foodId: number) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Food[]>([]);

  const addToCart = (food: Food) => {
    setCart((prev) => [...prev, food]);
  };

  const removeFromCart = (foodId: number) => {
    setCart((prev) => prev.filter((item) => item.food_id !== foodId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
