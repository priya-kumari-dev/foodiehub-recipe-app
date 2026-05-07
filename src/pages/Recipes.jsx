import { useContext } from "react"
import { Recipecontext } from "../context/RecipeContext"
import RecipeCard from "../components/RecipeCard"

const Recipes = () => {

  const { data } = useContext(Recipecontext)

  const renderrecipes = data.map((recipe) => (
    <RecipeCard
      key={recipe.id}
      recipe={recipe}
    />
  ))

  return (
    <div className="w-full min-h-screen py-10">

      {/* Heading */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-gray-800">
          Trending Recipes 🍕
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Discover delicious recipes made by top chefs
        </p>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {data.length > 0 ? (
          renderrecipes
        ) : (
          <h1 className="text-3xl font-semibold text-gray-500">
            No Recipes Found 😔
          </h1>
        )}

      </div>

    </div>
  )
}

export default Recipes