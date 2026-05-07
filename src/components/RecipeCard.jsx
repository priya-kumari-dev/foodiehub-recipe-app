import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { id, image, title, desc, chef } = props.recipe;

  return (
    <Link
      to={`/recipes/details/${id}`}
      className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 block"
    >

      {/* Recipe Image */}
      <div className="overflow-hidden">
        <img
          className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
          src={image}
          alt={title}
        />
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Chef Name */}
        <small className="text-orange-500 font-semibold tracking-wide uppercase">
          By {chef}
        </small>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mt-2">
          {title}
        </h1>

        {/* Description */}
        <p className="text-gray-500 mt-3 leading-relaxed">
          {desc.slice(0, 100)}...
          <span className="text-orange-500 font-medium ml-1">
            more
          </span>
        </p>

        {/* Button */}
        <button className="mt-5 px-5 py-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-medium shadow-md hover:scale-105 transition duration-300">
          View Recipe
        </button>

      </div>
    </Link>
  );
};

export default RecipeCard;