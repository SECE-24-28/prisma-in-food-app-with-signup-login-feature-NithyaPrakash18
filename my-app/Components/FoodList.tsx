"use client";

import { useState } from "react";
import FoodCard from "./FoodCard";
import SearchBar from "./SearchBar";
import { Food } from "@/types/food";
import { useCart } from "@/context/CartContext";

export default function FoodList({ foods }: { foods: Food[] }) {
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [sort, setSort] = useState("");
  const { cart, addToCart } = useCart();

  let filteredFoods = foods.filter((food) =>
    food.food_name.toLowerCase().includes(search.toLowerCase()),
  );

  if (category !== "All") {
    filteredFoods = filteredFoods.filter((food) => food.category === category);
  }

  if (sort === "low") {
    filteredFoods.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredFoods.sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <SearchBar search={search} setSearch={setSearch} />

      <br />
      <br />

      <label htmlFor="category-select">Category:</label>
      <select
        id="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>

        <option value="Veg">Veg</option>

        <option value="Non-Veg">Non-Veg</option>
      </select>

      <br />
      <br />

      <label htmlFor="sort-select">Sort Price:</label>
      <select
        id="sort-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort Price</option>

        <option value="low">Low To High</option>

        <option value="high">High To Low</option>
      </select>

      <br />
      <br />

      <h3>Cart Count : {cart.length}</h3>

      {filteredFoods.map((food) => (
        <FoodCard key={food.food_id} food={food} addToCart={addToCart} />
      ))}
    </>
  );
}
