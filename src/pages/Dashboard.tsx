import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  Edit2,
  Trash2,
  LogOut,
  LayoutDashboard,
  Plus,
  AlertTriangle,
  X,
} from "lucide-react";
import {
  fetchTask,
  deleteTask,
  updateTask,
} from "../services/Tasks/task.services";
import axios from "axios";

type TaskStatus = "To Do" | "In Progress" | "Completed";

interface ITask {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "To Do" as TaskStatus,
  });

  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const loadInitialData = async () => {
      try {
        const data = await fetchTask();
        if (isMounted && data?.result) setTasks(data.result);
      } catch (error) {
        if (isMounted) console.error("Load error:", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    loadInitialData();
    return () => {
      isMounted = false;
    };
  }, []);

  const refreshTasks = async () => {
    const data = await fetchTask();
    if (data?.result) setTasks(data.result);
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    toast.info("Logged out");
    navigate("/login");
  };

  const openDeleteModal = (id: string) => {
    setTaskToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (taskToDelete) {
      await deleteTask(taskToDelete);
      toast.success("Task deleted");
      setIsDeleteModalOpen(false);
      setTaskToDelete(null);
      refreshTasks();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("userToken");
    try {
      if (editingId) {
        await updateTask(editingId, formData);
        toast.success("Task updated");
      } else {
        await axios.post(
          "https://api-task-management-mlfv.onrender.com/api/task/",
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        toast.success("Task created");
      }
      setIsModalOpen(false);
      setEditingId(null);
      refreshTasks();
    } catch (err) {
      console.error(err);
      toast.error("Error saving task");
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case "Completed":
        return "text-emerald-600 bg-emerald-50 border-emerald-100";
      case "In Progress":
        return "text-blue-600 bg-blue-50 border-blue-100";
      default:
        return "text-amber-600 bg-amber-50 border-amber-100";
    }
  };

  if (isLoading)
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white text-slate-400 font-medium tracking-tight">
        Syncing workspace...
      </div>
    );

  return (
    <div className="flex min-h-screen bg-[#FDFDFD] font-sans">
      {/* SIDEBAR */}
      <aside className="w-20 lg:w-64 bg-black text-white flex flex-col transition-all duration-300 border-r border-white/5 shrink-0">
        <div className="p-8 mb-4">
          <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-black font-black text-xl">
            t.
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-4">
          <button className="flex items-center gap-4 w-full p-4 bg-zinc-900 rounded-2xl text-yellow-400">
            <LayoutDashboard size={22} />{" "}
            <span className="hidden lg:block font-bold">Dashboard</span>
          </button>
        </nav>

        <div className="p-6 border-t border-zinc-900">
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full p-4 text-zinc-500 hover:text-red-400 transition-colors"
          >
            <LogOut size={22} />{" "}
            <span className="hidden lg:block font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">
              Welcome, Ariel
            </h1>
            <p className="text-slate-400 text-md">
              You have{" "}
              <span className="text-black font-bold">{tasks.length} tasks</span>{" "}
              today.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white p-2 pr-5 rounded-2xl border border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center font-black text-black">
              AS
            </div>
            <div className="text-left">
              <p className="font-bold text-sm text-slate-900">Ariel Smith</p>
              <p className="text-[9px] uppercase tracking-widest font-black text-slate-400 leading-none">
                UI Designer
              </p>
            </div>
          </div>
        </header>

        <div className="flex justify-between items-end mb-8">
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide">
            Tasks
          </h2>
          <button
            onClick={() => {
              setFormData({ title: "", description: "", status: "To Do" });
              setEditingId(null);
              setIsModalOpen(true);
            }}
            className="bg-black text-white px-6 py-3.5 rounded-2xl flex items-center gap-2 hover:bg-zinc-800 transition-all active:scale-95 shadow-lg font-bold text-sm"
          >
            <Plus size={18} /> New Task
          </button>
        </div>

        {/* TASK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="group bg-white p-6 rounded-4xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-5">
                <div
                  className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${getStatusColor(task.status)}`}
                >
                  {task.status}
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => {
                      setEditingId(task._id);
                      setFormData(task);
                      setIsModalOpen(true);
                    }}
                    className="p-2 text-slate-400 hover:text-black transition-all"
                  >
                    <Edit2 size={15} />
                  </button>
                  <button
                    onClick={() => openDeleteModal(task._id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-lg mb-2 text-slate-800 leading-tight">
                {task.title}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-6 grow line-clamp-3">
                {task.description || "No description provided."}
              </p>

              <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  Progress
                </div>
                <div className="text-xs font-black text-slate-900">
                  {task.status === "Completed" ? "100%" : "35%"}
                </div>
              </div>
              <div className="w-full h-1.5 bg-slate-50 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ${task.status === "Completed" ? "bg-black w-full" : "bg-yellow-400 w-[35%]"}`}
                />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* COMPACT TASK MODAL (Create/Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-7 rounded-4xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 relative max-h-[90vh] overflow-y-auto scrollbar-hide"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-black text-xl text-slate-900 tracking-tight">
                {editingId ? "Edit Task" : "Add Task"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
                  Title
                </label>
                <input
                  className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl focus:bg-white focus:border-yellow-400 outline-none text-md font-bold text-slate-900 transition-all"
                  placeholder="E.g. Website Revamp"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl focus:bg-white focus:border-yellow-400 outline-none text-sm font-medium text-slate-700 transition-all resize-none"
                  placeholder="What needs to be done?"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
                  Status
                </label>
                <div className="relative">
                  <select
                    className="w-full bg-slate-50 border-2 border-transparent p-4 rounded-2xl focus:bg-white focus:border-yellow-400 outline-none appearance-none font-bold text-slate-900 cursor-pointer transition-all"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as TaskStatus,
                      })
                    }
                  >
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg
                      width="12"
                      height="8"
                      viewBox="0 0 12 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 1L6 6L11 1"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                type="submit"
                className="bg-black text-white flex-[1.5] py-4 rounded-2xl font-bold text-sm hover:bg-zinc-800 transition-all shadow-md"
              >
                {editingId ? "Save Changes" : "Create Task"}
              </button>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="bg-slate-100 text-slate-500 flex-1 py-4 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* COMPACT DELETE MODAL */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-60 p-4">
          <div className="bg-white p-8 rounded-4xl w-full max-w-xs shadow-2xl text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <AlertTriangle size={32} className="text-red-500" />
            </div>
            <h3 className="font-black text-lg text-slate-900 mb-2">
              Delete Task?
            </h3>
            <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6">
              This will remove the task permanently. Continue?
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={confirmDelete}
                className="bg-red-500 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-red-600 transition-all"
              >
                Delete
              </button>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="bg-slate-50 text-slate-500 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
