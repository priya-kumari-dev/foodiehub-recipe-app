import React, { useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Recipecontext } from '../context/RecipeContext'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

const SingleRecipe = () => {

  const { data, setdata } = useContext(Recipecontext)

  const navigate = useNavigate()

  const params = useParams()

  const recipe = data.find(
    (recipe) => recipe.id === params.id
  )

  if (!recipe) {
    return (
      <h1 className="text-5xl font-bold text-center mt-20 text-gray-500">
        Loading...
      </h1>
    )
  }

  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: recipe.title,
      chef: recipe.chef,
      image: recipe.image,
      inst: recipe.inst,
      desc: recipe.desc,
      ingr: recipe.ingr,
      category: recipe.category
    }
  })

  // Update Recipe
  const SubmitHandler = (updatedRecipe) => {

    const index = data.findIndex(
      (recipe) => params.id === recipe.id
    )

    const copydata = [...data]

    copydata[index] = {
      ...copydata[index],
      ...updatedRecipe
    }

    setdata(copydata)

    toast.success("🍕 Recipe Updated Successfully!")

    navigate("/recipes")
  }

  // Delete Recipe
  const DeleteHandler = () => {

    const filterdata = data.filter(
      (r) => r.id !== params.id
    )

    setdata(filterdata)

    toast.success("🗑️ Recipe Deleted!")

    navigate("/recipes")
  }

  useEffect(() => {

    console.log("SingleRecipe Mounted")

    return () => {
      console.log("SingleRecipe Unmounted")
    }

  }, [])

  return (

    <div className="w-full min-h-screen py-10">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT SECTION */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Recipe Image */}
          <img
            className="w-full h-[450px] object-cover"
            src={recipe.image}
            alt={recipe.title}
          />

          {/* Recipe Content */}
          <div className="p-8">

            <small className="text-orange-500 uppercase tracking-widest font-semibold">
              {recipe.category}
            </small>

            <h1 className="text-5xl font-extrabold text-gray-800 mt-3">
              {recipe.title}
            </h1>

            <h3 className="text-xl text-gray-500 mt-4">
              👨‍🍳 Chef: {recipe.chef}
            </h3>

            <p className="text-gray-600 leading-relaxed mt-6">
              {recipe.desc}
            </p>

            {/* Ingredients */}
            <div className="mt-10">

              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Ingredients 🥗
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {recipe.ingr}
              </p>

            </div>

            {/* Instructions */}
            <div className="mt-10">

              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Instructions 🍳
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {recipe.inst}
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <form
          onSubmit={handleSubmit(SubmitHandler)}
          className="bg-white shadow-2xl rounded-3xl p-10"
        >

          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Edit Recipe ✏️
          </h1>

          {/* Image */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Recipe Image URL
            </label>

            <input
              className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
              {...register("image")}
              type="url"
              placeholder="Enter Image URL"
            />

          </div>

          {/* Title */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Recipe Title
            </label>

            <input
              className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
              {...register("title")}
              type="text"
              placeholder="Recipe Title"
            />

          </div>

          {/* Chef */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Chef Name
            </label>

            <input
              className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400"
              {...register("chef")}
              type="text"
              placeholder="Chef Name"
            />

          </div>

          {/* Description */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              className="w-full border border-gray-300 rounded-xl p-4 h-28 resize-none outline-none focus:ring-2 focus:ring-orange-400"
              {...register("desc")}
              placeholder="Recipe Description"
            ></textarea>

          </div>

          {/* Ingredients */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Ingredients
            </label>

            <textarea
              className="w-full border border-gray-300 rounded-xl p-4 h-28 resize-none outline-none focus:ring-2 focus:ring-orange-400"
              {...register("ingr")}
              placeholder="Ingredients"
            ></textarea>

          </div>

          {/* Instructions */}
          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Instructions
            </label>

            <textarea
              className="w-full border border-gray-300 rounded-xl p-4 h-28 resize-none outline-none focus:ring-2 focus:ring-orange-400"
              {...register("inst")}
              placeholder="Instructions"
            ></textarea>

          </div>

          {/* Category */}
          <div className="mb-8">

            <label className="block font-semibold text-gray-700 mb-2">
              Category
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

          {/* Buttons */}
          <div className="flex gap-5">

            {/* Update Button */}
            <button
              type="submit"
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white text-lg font-semibold shadow-lg hover:scale-[1.02] transition duration-300"
            >
              Update Recipe 🍜
            </button>

            {/* Delete Button */}
            <button
              type="button"
              onClick={DeleteHandler}
              className="flex-1 py-4 rounded-xl bg-red-500 text-white text-lg font-semibold shadow-lg hover:bg-red-600 transition duration-300"
            >
              Delete 🗑️
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default SingleRecipe