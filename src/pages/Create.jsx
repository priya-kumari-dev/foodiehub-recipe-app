import { nanoid } from "nanoid"
import { useContext } from "react"
import { useForm } from "react-hook-form"
import { Recipecontext } from "../context/RecipeContext"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Create = () => {

  let navigate = useNavigate()

  const { data, setdata } = useContext(Recipecontext)

  const { register, handleSubmit, reset } = useForm()

  const SubmitHandler = (recipe) => {

    recipe.id = nanoid()

    setdata([...data, recipe])

    toast.success("🍕 New Recipe Created Successfully!")

    reset()

    navigate("/recipes")
  }

  return (

    <div className="min-h-screen flex items-center justify-center py-10">

      <form
        onSubmit={handleSubmit(SubmitHandler)}
        className="w-full max-w-3xl bg-white shadow-2xl rounded-3xl p-10"
      >

        {/* Heading */}
        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-gray-800">
            Create Recipe 🍔
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Share your delicious recipe with food lovers
          </p>

        </div>

        {/* Image URL */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Recipe Image URL
          </label>

          <input
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
            {...register("image")}
            type="url"
            placeholder="Enter Image URL"
          />

        </div>

        {/* Recipe Title */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Recipe Title
          </label>

          <input
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
            {...register("title")}
            type="text"
            placeholder="Enter Recipe Title"
          />

        </div>

        {/* Chef Name */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Chef Name
          </label>

          <input
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
            {...register("chef")}
            type="text"
            placeholder="Enter Chef Name"
          />

        </div>

        {/* Description */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Recipe Description
          </label>

          <textarea
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400 h-32 resize-none"
            {...register("desc")}
            placeholder="Write recipe description..."
          ></textarea>

        </div>

        {/* Ingredients */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Ingredients
          </label>

          <textarea
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400 h-32 resize-none"
            {...register("ingr")}
            placeholder="Write ingredients separated by comma"
          ></textarea>

        </div>

        {/* Instructions */}
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Cooking Instructions
          </label>

          <textarea
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400 h-32 resize-none"
            {...register("inst")}
            placeholder="Write cooking instructions separated by comma"
          ></textarea>

        </div>

        {/* Category */}
        <div className="mb-8">

          <label className="block text-gray-700 font-semibold mb-2">
            Select Category
          </label>

          <select
            className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
            {...register("category")}
          >

            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="supper">Supper</option>
            <option value="dinner">Dinner</option>

          </select>

        </div>

        {/* Submit Button */}
        <button
          className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white text-xl font-semibold shadow-lg hover:scale-[1.02] transition duration-300"
        >
          Save Recipe 🍜
        </button>

      </form>

    </div>
  )
}

export default Create