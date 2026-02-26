import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className=" shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center gap-8">
        <Link to="/" className="text-white bg-rose-600 px-4 py-2 rounded-lg font-medium transition hover:bg-rose-700">
          Home
        </Link>
        <Link to="/products" className="text-white bg-gray-400 px-4 py-2 rounded-lg font-medium transition hover:bg-rose-700">
          Products
        </Link>
        <Link to="/contact" className="text-white bg-purple-600 px-4 py-2 rounded-lg font-medium transition hover:bg-rose-700">
          Contact
        </Link>
      </div>
    </nav>
  );
} 

export default Navbar;
