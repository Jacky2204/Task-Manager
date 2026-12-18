import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen border border-b-blue-400">
      <TopBar />
      <h1>Dashboard</h1>
      <h1>Welcome, {user?.name}</h1>
      <p>Role: {user?.role}</p>

      <button onClick={logout}>Logout</button>
      <Sidebar />
    </div>
  );
};

export default Dashboard;
