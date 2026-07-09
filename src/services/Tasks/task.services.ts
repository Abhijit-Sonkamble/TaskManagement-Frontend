import axios from "axios";

// const API_URL = "http://localhost:8000/api/task";
const API_URL = "https://api-task-management-mlfv.onrender.com/api/task";

export type TaskStatus = "To Do" | "In Progress" | "Completed";

export interface ITaskData {
  title: string;
  description: string;
  status: TaskStatus;
}

// Helper to get token
const getAuthHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
});

export const fetchTask = async () => {
  try {
    const res = await axios.get(API_URL, getAuthHeader());
    return res.data;
  } catch (error) {
    console.error("Task Fetch Failed", error);
    return null;
  }
};

// Delete
export const deleteTask = async (id: string) => {
  return await axios.patch(
    `${API_URL}/${id}`,
    { isDeleted: true },
    getAuthHeader(),
  );
};

// Update Task
export const updateTask = async (id: string, data: ITaskData) => {
  return await axios.put(`${API_URL}/${id}`, data, getAuthHeader());
};
