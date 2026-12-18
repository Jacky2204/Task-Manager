import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";

const Profile = () => {
  return (
    <div className="min-h-screen border border-b-blue-400">
      <TopBar />
      <h1>Profile</h1>

      <Sidebar />
    </div>
  );
};

export default Profile;
