import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { FaShoppingCart, FaSignOutAlt } from "react-icons/fa";

export default function Navbar({ user }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const cartCount = cart?.items?.reduce((sum, item) => sum + item.qty, 0) || 0;

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 bg-black text-white py-4 px-6 shadow-md">
      <div className="flex flex-wrap justify-between items-center max-w-7xl mx-auto">
        <div className="font-bold text-xl mb-2 sm:mb-0">
          <Link to="/">DynaShop</Link>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {user && user.role === "User" && (
            <Link
              to="/cart"
              className="relative flex items-center gap-1 px-2 py-1 hover:text-gray-300 rounded transition"
            >
              <FaShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {!user && (
            <Link
              to="/auth"
              className="px-2 py-1 hover:text-gray-300 rounded transition"
            >
              Login
            </Link>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-2 py-1 hover:text-gray-300 rounded transition"
            >
              <FaSignOutAlt size={22} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
