import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import MyContext from "../Authentication/CreatContext";
import LS_USER_KEY from "../Services/Constant";

export default function LogoutButton() {
  const { setAuthenticated, setToken } = useContext(MyContext)!;
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuthenticated(false);
    setToken(null);
    localStorage.removeItem(LS_USER_KEY);
    navigate("/login");
  };

  return (
    <button onClick={handleLogout} className="border-2 rounded px-4 py-2">
      Logout
    </button>
  );
}