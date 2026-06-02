"use server";

import pool from "@/lib/db";
import { revalidatePath } from "next/cache";

/* =========================
   GET ALL FOODS
========================= */

export async function getFoods() {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      ORDER BY food_id
      `
    );

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SEARCH FOOD
========================= */

export async function searchFoods(
  searchTerm: string
) {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      WHERE LOWER(food_name)
      LIKE LOWER($1)
      ORDER BY food_id
      `,
      [`%${searchTerm}%`]
    );

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   FILTER BY CATEGORY
========================= */

export async function filterFoods(
  category: string
) {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      WHERE category = $1
      ORDER BY food_id
      `,
      [category]
    );

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SORT PRICE LOW TO HIGH
========================= */

export async function sortLowToHigh() {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      ORDER BY price ASC
      `
    );

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   SORT PRICE HIGH TO LOW
========================= */

export async function sortHighToLow() {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      ORDER BY price DESC
      `
    );

    return result.rows;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/* =========================
   ADD FOOD
========================= */

export async function addFood(
  formData: FormData
) {
  try {
    const food_name =
      formData.get("food_name");

    const price =
      formData.get("price");

    const description =
      formData.get("description");

    const category =
      formData.get("category");

    await pool.query(
      `
      INSERT INTO foods
      (
        food_name,
        price,
        description,
        category
      )
      VALUES ($1,$2,$3,$4)
      `,
      [
        food_name,
        price,
        description,
        category,
      ]
    );

    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}

/* =========================
   DELETE FOOD
========================= */

export async function deleteFood(
  food_id: number
) {
  try {
    await pool.query(
      `
      DELETE FROM foods
      WHERE food_id = $1
      `,
      [food_id]
    );

    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}

/* =========================
   GET FOOD BY ID
========================= */

export async function getFoodById(
  food_id: number
) {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM foods
      WHERE food_id = $1
      `,
      [food_id]
    );

    return result.rows[0];
  } catch (error) {
    console.error(error);
    return null;
  }
}

/* =========================
   UPDATE FOOD
========================= */

export async function updateFood(
  formData: FormData
) {
  try {
    const food_id =
      formData.get("food_id");

    const food_name =
      formData.get("food_name");

    const price =
      formData.get("price");

    const description =
      formData.get("description");

    const category =
      formData.get("category");

    await pool.query(
      `
      UPDATE foods
      SET
        food_name = $1,
        price = $2,
        description = $3,
        category = $4
      WHERE food_id = $5
      `,
      [
        food_name,
        price,
        description,
        category,
        food_id,
      ]
    );

    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
}