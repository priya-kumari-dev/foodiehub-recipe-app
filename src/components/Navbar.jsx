import { NavLink } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md px-10 py-5 rounded-b-3xl flex items-center justify-between">

      {/* Logo */}
      <h1 className="text-3xl font-bold text-orange-500">
        FoodieHub
      </h1>

      {/* Nav Links */}
      <div className="flex items-center gap-10 text-lg font-medium">

        <NavLink
          className={(e) =>
            e.isActive
              ? "text-orange-500"
              : "text-gray-700 hover:text-orange-500 transition"
          }
          to="/"
        >
          Home
        </NavLink>

        <NavLink
          className={(e) =>
            e.isActive
              ? "text-orange-500"
              : "text-gray-700 hover:text-orange-500 transition"
          }
          to="/recipes"
        >
          Recipes
        </NavLink>

        <NavLink
          className={(e) =>
            e.isActive
              ? "text-orange-500"
              : "text-gray-700 hover:text-orange-500 transition"
          }
          to="/about"
        >
          About
        </NavLink>

        {/* Create Recipe Button */}
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
              : "px-5 py-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg hover:scale-105 transition duration-300"
          }
          to="/create-recipe"
        >
          Create Recipe
        </NavLink>

      </div>
    </nav>
  )
}

export default Navbar