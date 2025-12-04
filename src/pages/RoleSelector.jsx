import { useNavigate } from "react-router-dom";

export default function RoleSelector() {
  const navigate = useNavigate();

  const handleSelectRole = (role) => {
    navigate(`/auth?role=${role.toLowerCase()}`);
  };

  return (
    <div className="flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
        Welcome to Dynashop
      </h1>

      <h2 className="text-1xl sm:text-2xl font-semibold mb-6 text-center">
        Select Your Role
      </h2>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => handleSelectRole("Admin")}
          className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition text-base"
        >
          Admin
        </button>
        <button
          onClick={() => handleSelectRole("User")}
          className="px-6 py-2 bg-blue-800 text-white rounded hover:bg-blue-400 transition text-base"
        >
          User
        </button>
      </div>
    </div>
  );
}
