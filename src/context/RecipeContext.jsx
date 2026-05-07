import { nanoid } from "nanoid";
import { createContext, useState } from "react";

export const Recipecontext = createContext(null);

const RecipeContext = (props) => {

  const [data, setdata] = useState([
    {
      id: nanoid(),

      image:
        "https://cdn.dummyjson.com/recipe-images/1.webp",

      title: "Classic Margherita Pizza",

      chef: "Chef Mario",

      desc:
        "A simple and classic Italian pizza made with fresh mozzarella, basil, and tomato sauce.",

      ingr:
        "Pizza dough, Tomato sauce, Fresh mozzarella cheese, Fresh basil leaves, Olive oil, Salt and pepper to taste",

      inst:
        "Preheat oven to 475°F, Roll out dough and add sauce, Add mozzarella and basil, Drizzle olive oil and season, Bake for 12-15 minutes, Slice and serve hot",

      category: "Dinner",

      cookingTime: "25 mins",

      calories: "320 kcal",
    },

    {
      id: nanoid(),

      image:
        "https://cdn.dummyjson.com/recipe-images/2.webp",

      title: "Creamy Alfredo Pasta",

      chef: "Chef Isabella",

      desc:
        "Rich and creamy Alfredo pasta tossed with parmesan cheese and fresh herbs.",

      ingr:
        "Pasta, Butter, Garlic, Heavy cream, Parmesan cheese, Black pepper, Parsley",

      inst:
        "Boil pasta, Prepare Alfredo sauce using butter, garlic and cream, Add parmesan cheese, Toss pasta in sauce, Garnish and serve",

      category: "Lunch",

      cookingTime: "20 mins",

      calories: "450 kcal",
    },

    {
      id: nanoid(),

      image:
        "https://cdn.dummyjson.com/recipe-images/3.webp",

      title: "Spicy Chicken Burger",

      chef: "Chef John",

      desc:
        "Juicy crispy chicken burger loaded with fresh veggies and spicy sauce.",

      ingr:
        "Chicken patty, Burger buns, Lettuce, Tomato, Onion, Mayo, Hot sauce",

      inst:
        "Fry chicken patty until crispy, Toast buns, Assemble burger with veggies and sauces, Serve hot",

      category: "Fast Food",

      cookingTime: "30 mins",

      calories: "520 kcal",
    },

    {
      id: nanoid(),

      image:
        "https://cdn.dummyjson.com/recipe-images/4.webp",

      title: "Chocolate Lava Cake",

      chef: "Chef Sophia",

      desc:
        "Soft and gooey chocolate lava cake with melted chocolate center.",

      ingr:
        "Dark chocolate, Butter, Sugar, Eggs, Flour, Vanilla essence",

      inst:
        "Prepare batter, Pour into molds, Bake for 10 minutes, Serve warm with ice cream",

      category: "Dessert",

      cookingTime: "15 mins",

      calories: "390 kcal",
    },
  ]);

  return (
    <Recipecontext.Provider value={{ data, setdata }}>
      {props.children}
    </Recipecontext.Provider>
  );
};

export default RecipeContext;