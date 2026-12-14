import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <h1>Home Page</h1>

      <button
        onClick={() => {
          navigate("/login");
        }}
      >
        Get Started
      </button>
    </>
  );
};

export default Home;
