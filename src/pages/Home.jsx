import axios from '../utils/axios'
import React, { useEffect } from 'react'

const Home = () => {

  const getproduct = async () => {

    try {
      const response = await axios.get("/products")
      console.log(response.data)
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getproduct()
  }, [])

  return (

    <div className="w-full min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between py-16 gap-12">

        {/* Left Content */}
        <div className="flex-1">

          <small className="text-orange-500 font-semibold tracking-widest uppercase">
            Welcome To FoodieHub
          </small>

          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight mt-4">

            Discover
            <span className="text-orange-500"> Delicious </span>
            Recipes For Every Mood 🍕

          </h1>

          <p className="mt-6 text-lg text-gray-500 leading-relaxed max-w-2xl">

            Explore trending recipes, discover new flavors,
            and cook restaurant-style meals at home.
            FoodieHub brings food lovers together with tasty recipes
            crafted with passion.

          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-8">

            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white text-lg font-semibold shadow-lg hover:scale-105 transition duration-300">

              Explore Recipes

            </button>

            <button
              onClick={getproduct}
              className="px-8 py-4 rounded-full border-2 border-orange-400 text-orange-500 text-lg font-semibold hover:bg-orange-400 hover:text-white transition duration-300"
            >

              Get Products

            </button>

          </div>

        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">

          <img
            className="w-full max-w-xl drop-shadow-2xl hover:scale-105 transition duration-500"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
            alt="Food"
          />

        </div>

      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 py-20">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <div className="text-6xl">
            🍔
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-5">
            Tasty Recipes
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Discover mouth-watering dishes crafted by food lovers and expert chefs.
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <div className="text-6xl">
            👨‍🍳
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-5">
            Expert Cooking
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Learn cooking techniques and create restaurant-quality meals at home.
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <div className="text-6xl">
            ❤️
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-5">
            Made With Love
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Every recipe is designed to bring joy, comfort, and happiness through food.
          </p>

        </div>

      </section>

    </div>
  )
}

export default Home