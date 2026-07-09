import axios from "axios";

export interface ILoginData {
  email: string;
  password: string;
}

// Token
export const getToken = () => {
  return localStorage.getItem("userToken") || "";
};

// Login
export const loginUser = async (data: ILoginData) => {
  try {
    const res = await axios.post(
      "https://api-task-management-mlfv.onrender.com/api/auth/user/loginUser",
      data,
    );

    console.log("Response : ", res.data);
    return res.data;
  } catch (error) {
    console.error("User Login failed:", error);

    if (axios.isAxiosError(error)) {
      return error.response?.data;
    }
    throw error;
  }
};
