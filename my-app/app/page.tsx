import { getFoods } from "@/app/actions/foodActions";
import FoodList from "@/Components/FoodList";

export default async function Home() {
  const foods = await getFoods();

  return <FoodList foods={foods} />;
}
