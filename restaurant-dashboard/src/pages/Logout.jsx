
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
function Logout() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    navigate("/login", { replace: true });
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-lg px-4 py-2 text-red-600 transition"
    >
      <span>Logout</span>
      <FiLogOut className="rotate-270" />
    </button>
  );
}

export default Logout;
