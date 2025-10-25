import { NavLink } from "react-router-dom";
import { FaBookmark, FaHeart, FaSearch } from "react-icons/fa";
import { PiUsersFill } from "react-icons/pi";
import { AiFillHome } from "react-icons/ai";

const Title = () => {
  return (
    <div className="container mx-auto mt-5 justify-around space-y-10 text-xl md:flex">
      <div className="mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 font-semibold ${
              isActive
                ? "text-indigo-500"
                : "mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold"
            }`
          }
        >
          <FaSearch />
          Exploer
        </NavLink>
      </div>
      <span className="hidden md:block">|</span>
      <hr className="mx-28 md:hidden"></hr>
      <div className="mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold">
        <NavLink
          to="/my-posts"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 font-semibold ${
              isActive
                ? "text-indigo-500"
                : "mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold"
            }`
          }
        >
          <AiFillHome />
          My Posts
        </NavLink>
      </div>
      <span className="hidden md:block">|</span>
      <hr className="mx-28 md:hidden"></hr>
      <div className="mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold">
        <NavLink
          to="/saved-posts"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 font-semibold ${
              isActive
                ? "text-indigo-500"
                : "mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold"
            }`
          }
        >
          <FaBookmark />
          Saved Posts
        </NavLink>
      </div>
      <span className="hidden md:block">|</span>
      <hr className="mx-28 md:hidden"></hr>
      <div className="mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold">
        <NavLink
          to="/liked-posts"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 font-semibold ${
              isActive
                ? "text-indigo-500"
                : "mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold"
            }`
          }
        >
          <FaHeart />
          Liked Posts
        </NavLink>
      </div>
      <span className="hidden md:block">|</span>
      <hr className="mx-28 md:hidden"></hr>
      <div className="mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold">
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2 font-semibold ${
              isActive
                ? "text-indigo-500"
                : "mx-auto flex w-fit cursor-pointer items-center gap-2 font-semibold"
            }`
          }
        >
          <PiUsersFill />
          Users
        </NavLink>
      </div>
      <hr className="mx-28 md:hidden"></hr>
    </div>
  );
};

export default Title;
