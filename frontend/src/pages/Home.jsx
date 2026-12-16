import { useNavigate } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-(--bg-main) px-4">
      <h1 className="text-center text-5xl font-bold tracking-tight text-(--text-heading) sm:text-7xl md:text-9xl">
        Task Manager
      </h1>

      <p className="text-center text-lg text-(--text-muted)">
        Organize your work. Manage your tasks. Achieve your goals.
      </p>

      <button
        onClick={() => navigate("/login")}
        className="flex items-center gap-3 rounded-lg border border-transparent bg-(--primary) px-6 py-3 font-semibold text-(--btn-text) transition-all duration-200 hover:bg-(--primary-hover) active:scale-95 cursor-pointer"
      >
        Get Started
        <FaLongArrowAltRight />
      </button>
    </div>
  );
};

export default Home;
