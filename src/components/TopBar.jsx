// import { FaPlus } from "react-icons/fa";
import { TbLogout } from "react-icons/tb";
import { useAuth } from "../context/AuthContext";
import { CgProfile } from "react-icons/cg";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";

const TopBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="top-0 z-30 w-full h-20  border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl flex items-center justify-center md:justify-between">
      {/* Logo */}
      <h1 className="text-2xl font-bold tracking-tighter md:text-4xl font-serif">
        Task Manager
      </h1>

      <div className="hidden md:flex justify-center gap-8">
        <h1
          className="text-center px-3 py-3 font-semibold text-lg flex gap-1 hover:text-[var(--primary)] cursor-pointer"
          onClick={() => {
            navigate("/profile");
          }}
        >
          <CgProfile className="text-2xl" /> Hello, {user?.name}! 👋
        </h1>

        {/* Logout */}
        <Button icon={<TbLogout />} onClick={logout} />
      </div>
    </div>
  );
};

export default TopBar;
