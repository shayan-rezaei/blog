import { FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-gray-300 py-20 text-center text-gray-800">
      <h1 className="text-9xl font-extrabold">BLOG</h1>
      <button className="mt-16 cursor-pointer rounded-xl bg-indigo-500 px-8 py-3 text-white transition-all duration-300 hover:shadow-lg">
        <div className="flex items-center gap-2">
          <FaPlus />
          <Link to="/add-new-post" className="font-semibold">
            ADD NEW POST
          </Link>
        </div>
      </button>
    </div>
  );
};

export default Header;
