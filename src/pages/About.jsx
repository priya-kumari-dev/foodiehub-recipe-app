import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen py-16">

      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">

        <h1 className="text-6xl font-extrabold text-gray-800 leading-tight">
          Welcome To
          <span className="text-orange-500"> FoodieHub 🍔</span>
        </h1>

        <p className="mt-6 text-xl text-gray-500 leading-relaxed">
          Discover delicious recipes, explore trending dishes,
          and bring restaurant-style cooking right into your kitchen.
          FoodieHub is built for every food lover who enjoys cooking,
          experimenting, and sharing amazing meals with others.
        </p>

      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <div className="text-6xl">
            🍕
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-5">
            Delicious Recipes
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Explore mouth-watering recipes from different cuisines and make every meal special.
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

          <div className="text-6xl">
            👨‍🍳
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mt-5">
            Expert Chefs
          </h2>

          <p className="text-gray-500 mt-4 leading-relaxed">
            Learn cooking techniques and discover dishes crafted by talented chefs.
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
            Every recipe on FoodieHub is created to bring joy, comfort, and happiness through food.
          </p>

        </div>

      </div>

      {/* Owner Section */}
      <div className="mt-24 bg-white rounded-3xl shadow-xl p-12 text-center">

        <h2 className="text-5xl font-bold text-gray-800">
          Meet The Creator 👩‍💻
        </h2>

        <div className="mt-8 flex flex-col items-center">

          {/* Profile Circle */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white text-5xl font-bold shadow-lg">
            PK
          </div>

          <h3 className="mt-6 text-4xl font-bold text-orange-500">
            Priya Kumari
          </h3>

          <p className="mt-4 text-lg text-gray-500 max-w-2xl leading-relaxed">
            Priya Kumari is the creator and developer of FoodieHub.
            Passionate about MERN stack development and creative UI design,
            she built this platform to combine technology with the love of food.
            FoodieHub reflects her vision of making cooking fun,
            modern, and accessible for everyone.
          </p>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="mt-20 text-center">

        <h2 className="text-5xl font-bold text-gray-800">
          Cook. Share. Enjoy 🍜
        </h2>

        <p className="mt-6 text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          FoodieHub is more than just a recipe app —
          it’s a community for passionate food lovers.
          Whether you're a beginner or a pro chef,
          there’s always something delicious waiting for you.
        </p>

        <button className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white text-lg font-semibold shadow-lg hover:scale-105 transition duration-300">
          Explore Recipes
        </button>

      </div>

    </div>
  )
}

export default About