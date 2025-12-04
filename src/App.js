import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RoleSelector from "./pages/RoleSelector";
import AuthPage from "./pages/AuthPage";
import ProductListPage from "./pages/ProductListPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const auth = useSelector((state) => state.auth);
  const location = useLocation();
  const hideLayout = location.pathname === "/" || location.pathname === "/auth";

  return (
    <div className="min-h-screen flex flex-col">
      {!hideLayout && <Navbar user={auth.user} />}

      <main className="container mx-auto p-4 flex-1">
        <Routes>
          <Route path="/" element={<RoleSelector />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="Admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/user"
            element={
              <ProtectedRoute role="User">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </div>
  );
}
