import { Route, Routes } from "react-router-dom"

import Home from "../pages/Home"
import Recipes from "../pages/Recipes"
import About from "../pages/About"
import Create from "../pages/Create"
import SingleRecipe from "../pages/SingleRecipe"

const Mainroutes = () => {
  return (

    <div className="w-full">

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Recipes Page */}
        <Route
          path="/recipes"
          element={<Recipes />}
        />

        {/* Single Recipe Details */}
        <Route
          path="/recipes/details/:id"
          element={<SingleRecipe />}
        />

        {/* Create Recipe */}
        <Route
          path="/create-recipe"
          element={<Create />}
        />

        {/* About Page */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">

              <h1 className="text-8xl font-extrabold text-orange-500">
                404
              </h1>

              <h2 className="text-4xl font-bold text-gray-800 mt-4">
                Page Not Found 😔
              </h2>

              <p className="text-gray-500 mt-4 text-lg">
                The page you're looking for doesn't exist.
              </p>

            </div>
          }
        />

      </Routes>

    </div>
  )
}

export default Mainroutes