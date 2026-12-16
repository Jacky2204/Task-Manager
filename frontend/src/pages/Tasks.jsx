import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const Tasks = async () => {
    const response = await api.get("/tasks");
      console.log(response?.data?.tasks);
      setTasks(response?.data?.tasks);
      
  };

  useEffect(() => {
    Tasks();
  }, []);
  return (
    <div className="min-h-screen border border-b-blue-400">
      <TopBar />
      <h1 className="text-center p-3 text-2xl font-bold">Tasks</h1>
      <table className="w-[98vw] border mx-auto">
        <tr className="text-(--primary-light) bg-(--primary-active)">
          <th >Title</th>
          <th >Description</th>
          <th >Status</th>
          <th >Priority</th>
          <th >Completion Date</th>
          {user?.role === "admin" && <th >User Name</th>}
        </tr>
        {tasks.map((task) => {
          return (
            <tr>
              <td className="border">{task?.title}</td>
              <td className="border">{task?.description}</td>
              <td className="border">{task?.status}</td>
              <td className="border">{task?.priority}</td>
              <td className="border">{task?.due_date}</td>
              <td className="border">
                {task?.user?.name?.charAt(0).toUpperCase() || "User"}
              </td>
            </tr>
          );
        })}
      </table>

      <Sidebar />
    </div>
  );
};

export default Tasks;
