import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const defaultRole = query.get("role") === "admin" ? "Admin" : "User";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role] = useState(defaultRole);
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const getUsersFromStorage = () =>
    JSON.parse(localStorage.getItem("users") || "[]");

  const saveUserToStorage = (user) => {
    const users = getUsersFromStorage();
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    if (role === "Admin") {
      if (username === "admin" && password === "admin123") {
        const authUser = { username, role: "Admin", token: "dummyJWT" };
        dispatch(setUser(authUser));
        localStorage.setItem("user", JSON.stringify(authUser));
        navigate("/admin");
      } else {
        setError("Invalid admin credentials");
      }
      return;
    }

    const users = getUsersFromStorage();
    const existingUser = users.find(
      (u) => u.username === username && u.password === password
    );
    if (existingUser) {
      const authUser = { username, role: "User", token: "dummyJWT" };
      dispatch(setUser(authUser));
      localStorage.setItem("user", JSON.stringify(authUser));
      navigate("/user");
    } else {
      setError("Invalid username or password");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    const users = getUsersFromStorage();
    if (users.find((u) => u.username === username)) {
      setError("Username already exists");
      return;
    }

    const newUser = { username, password, role: "User" };
    saveUserToStorage(newUser);
    alert("Registration successful! You can now login.");
    setIsRegister(false);
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        {role} {isRegister ? "Register" : "Login"}
      </h2>
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form
        onSubmit={isRegister ? handleRegister : handleLogin}
        className="space-y-4"
      >
        <div>
          <label className="block mb-1">Username</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full border border-gray-300 p-2 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-2 cursor-pointer text-gray-600"
            >
              {showPassword ? (
                <AiFillEyeInvisible size={22} />
              ) : (
                <AiFillEye size={22} />
              )}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      {role === "User" && (
        <p className="text-center mt-4 text-sm">
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="text-blue-600 hover:underline"
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      )}
    </div>
  );
}
