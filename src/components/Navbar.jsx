import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-3xl font-bold text-white">
          AI Job Board
        </h1>

        <div className="space-x-8">
          <Link to="/" className="text-white hover:text-yellow-300 font-semibold">
            Home
          </Link>

          <Link to="/" className="text-white hover:text-yellow-300 font-semibold">
            Jobs
          </Link>

          <Link to="/admin" className="text-white hover:text-yellow-300 font-semibold">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;