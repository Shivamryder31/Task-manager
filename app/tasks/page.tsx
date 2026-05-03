"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import useTasks from "@/hooks/useTasks";
import { toast } from "react-toastify";

export default function TasksPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const tasks = useSelector((state: RootState) => state.tasks.list);
  const user = useSelector((state: RootState) => state.auth.user);

  const [editTask, setEditTask] = useState<any>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 3;

  const { getAllTasks, toggleTaskStatus, deleteTaskById } = useTasks();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }
    getAllTasks();
  }, [router]);


const handleLogout = () => {
  localStorage.clear();
  dispatch(logout());

  toast.success("Logout successful 👋");

  router.push("/");
};

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return task.status === "pending";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  const totalPages = Math.ceil(filteredTasks.length / ITEMS_PER_PAGE);

  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 bg-white/70 backdrop-blur border-b shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-600">
          🚀 Task Manager
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">
            👤 {user?.name || "User"}
          </span>

          <button
            onClick={handleLogout}
            className="px-4 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* MAIN */}
      <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 px-4">

        {/* LEFT CARD */}
        <div className="bg-white/80 backdrop-blur border rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4 text-indigo-600">
            ➕ Create Task
          </h2>

          <TaskForm editTask={editTask} setEditTask={setEditTask} />
        </div>

        {/* RIGHT CARD */}
        <div className="bg-white/80 backdrop-blur border rounded-2xl shadow-lg p-6">

          {/* TITLE + FILTER */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-indigo-600">
              📋 Your Tasks
            </h2>

            <div className="flex gap-2 text-xs">
              {["all", "pending", "completed"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={`px-3 py-1 rounded-full transition ${
                    filter === f
                      ? f === "completed"
                        ? "bg-green-500 text-white"
                        : f === "pending"
                        ? "bg-yellow-500 text-white"
                        : "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* TASK LIST */}
          {paginatedTasks.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-10">
              😴 No tasks found
            </p>
          ) : (
            <TaskList
              tasks={paginatedTasks}
              onToggle={(task, index) =>
                toggleTaskStatus(task._id, index)
              }
              onDelete={(task, index) =>
                deleteTaskById(task._id, index)
              }
              onEdit={(task) => setEditTask(task)}
            />
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center mt-6">
              
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-40"
              >
                ⬅ Prev
              </button>

              <span className="text-sm text-gray-600">
                Page {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-4 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-40"
              >
                Next ➡
              </button>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}