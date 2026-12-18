import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  MdOutlineEdit,
  MdOutlineDelete,
  MdOutlineRemoveRedEye,
} from "react-icons/md";
import Box from "../components/Box";

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  // handle pop up box
  const [box, setBox] = useState(false);
  const [value, setValue] = useState("");
  const [selectTask, setSelectTask] = useState([]);

  // for handling error and loading
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // for pagination
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_entries: 0,
    per_page: 10,
  });

  const Tasks = async () => {
    try {
      setError("");

      const response = await api.get(`/tasks?page=${page}`);

      setTasks(response?.data?.tasks || []);
      setPagination(
        response.data.pagination || {
          current_page: 1,
          total_pages: 1,
          total_entries: 0,
          per_page: 10,
        },
      );
    } catch (error) {
      console.error("Error fetching tasks:", error);

      setError(error.response?.data?.message || "Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  };

  // for popup
  const handleBox = (action, task) => {
    setBox(!box);
    setValue(action);
    setSelectTask(task);
  };

  useEffect(() => {
    Tasks();
  }, []);
  return (
    <div className="min-h-screen relative items-center">
      {/* pop up box */}
      {box && (
        <Box
          onCancel={handleBox}
          value={value}
          task={selectTask}
          onTask={Tasks}
        />
      )}

      <TopBar />

      <h1 className="text-center p-3 text-2xl font-bold">Tasks</h1>

      {loading ? (
        <p className="text-center mt-5">Loading tasks...</p>
      ) : error ? (
        <p className="text-center text-red-600 mt-5">{error}</p>
      ) : tasks.length === 0 ? (
        <p className="text-center mt-5">No tasks found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-[98vw] border border-(--border) rounded-lg mx-auto ">
            <tr className="text-(--primary-light) bg-(--primary-active) text-center ">
              <th className="p-1 sm:text-sm">Sr.No.</th>
              <th className="p-1 sm:text-sm">Title</th>
              <th className="p-1 sm:text-sm">Description</th>
              <th className="p-1 sm:text-sm">Status</th>
              <th className="p-1 sm:text-sm">Priority</th>
              <th className="p-1 sm:text-sm">Completion Date</th>
              {user?.role === "admin" && <th className="p-1 ">User Name</th>}
              <th className="p-1 ">Actions</th>
            </tr>
            {tasks.map((task, index) => {
              return (
                <tr
                  className={`text-center hover:bg-emerald-400 ${index % 2 == 0 ? "bg-emerald-100" : "bg-emerald-200"}`}
                >
                  <td className="p-1 border-2 border-(--border) sm:text-sm">
                    {index + 1}
                  </td>
                  <td className="p-1 border-2 border-(--border) sm:text-sm">
                    {task?.title}
                  </td>
                  <td className="p-1 border-2 border-(--border) text-wrap sm:text-sm">
                    {task?.description}
                  </td>
                  <td
                    className={` p-1 border-2 border-(--border) px-1 sm:text-sm`}
                  >
                    <div className="bg-white rounded-full">
                      <p
                        className={`border-2 border-(--border) rounded-full  p-0.5 sm:text-sm ${task?.status.replaceAll("_", " ") == "Completed" ? "bg-(--success)/50 text-emerald-800" : task?.status.replaceAll("_", " ") == "In Progress" ? "bg-(--warning)/50 text-orange-800" : "bg-(--danger)/50 text-red-800"}`}
                      >
                        {task?.status.replaceAll("_", " ")}
                      </p>
                    </div>
                  </td>

                  <td
                    className={`p-1 border-2 border-(--border) px-1 sm:text-sm`}
                  >
                    <div className="bg-white rounded-full">
                      <p
                        className={`border-2 border-(--border) rounded-full  p-0.5 sm:text-sm ${task?.priority == "Low" ? "bg-(--success)/50 text-emerald-800" : task?.priority == "Medium" ? "bg-(--warning)/50 text-orange-800" : "bg-(--danger)/50 text-red-800"}`}
                      >
                        {task?.priority}
                      </p>
                    </div>
                  </td>
                  <td className="p-1 border-2 border-(--border) sm:text-sm">
                    {task?.due_date.split("-").reverse().join("/")}
                  </td>
                  {user?.role === "admin" && (
                    <td className="border-2 border-(--border) sm:text-sm">
                      {task?.user?.name || "User"}
                    </td>
                  )}

                  <td className="border-2 border-(--border)">
                    <div className="gap-2  flex items-center justify-center p-1">
                      {/* view */}
                      <button
                        className="rounded-lg bg-blue-50 p-2 text-sm text-[var(--info)] cursor-pointer "
                        onClick={() => {
                          handleBox("view", task);
                        }}
                      >
                        <MdOutlineRemoveRedEye className="md:h-5 md:w-5" />
                      </button>
                      {/* edit */}
                      <button
                        className="rounded-lg bg-emerald-50 p-2 text-sm text-[var(--success)] cursor-pointer "
                        onClick={() => {
                          handleBox("edit", task);
                        }}
                      >
                        <MdOutlineEdit className="md:h-5 md:w-5" />
                      </button>

                      {/* delete */}
                      <button
                        className="rounded-lg bg-red-50 p-2 text-sm text-[var(--danger)] cursor-pointer"
                        onClick={() => {
                          handleBox("delete", task);
                        }}
                      >
                        <MdOutlineDelete className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </table>
        </div>
      )}

      {/* Add Pagination */}
      <div className="flex justify-center items-center gap-4 p-5">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page <= 1}
          className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40"
        >
          Previous
        </button>

        <span>
          Page {pagination.current_page || 1} of {pagination.total_pages || 1}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= (pagination.total_pages || 1)}
          className="px-4 py-2 bg-(--primary) text-white rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>

      <Sidebar />
    </div>
  );
};

export default Tasks;
