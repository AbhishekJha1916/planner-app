import { Link } from "react-router-dom";

const Navbar = () => {

  return (
    <nav className="bg-gray-500 dark:bg-gray-900 text-black dark:text-white py-3 px-3 flex justify-between items-center">
      <h1 className="text-lg font-bold">Planner App</h1>

      <div className="flex gap-4 items-center">
        <Link to="/todos" className="hover:text-gray-300">
          Todos
        </Link>

        <Link to="/planner" className="hover:text-gray-300">
          Planner
        </Link>

        <Link to="/week" className="hover:text-gray-300">
          Weekly
        </Link>

        <Link to="/profile" className="hover:text-gray-300">
          Profile
        </Link>

        <Link to="/settings" className="hover:text-gray-300">
          Settings
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
