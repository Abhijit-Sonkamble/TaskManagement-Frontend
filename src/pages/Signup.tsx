import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import axios from "axios";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    setLoader(true);
    try {
      await axios.post(
        "https://api-task-management-mlfv.onrender.com/api/auth/user/registerUser",
        formData,
      );
      toast.success("Account created! Let's login.");
      navigate("/login");
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFDFD] p-6">
      {/* Brand Logo Header */}
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-yellow-400 font-black text-xl shadow-lg">
          t.
        </div>
        <span className="text-2xl font-black text-black uppercase tracking-tighter">
          Taskify
        </span>
      </div>

      <form
        onSubmit={handleSignup}
        className="bg-white p-10 rounded-[40px] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] border border-slate-100 w-full max-w-md space-y-6"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Join us
          </h2>
          <p className="text-slate-400 font-medium mt-2">
            Start managing your tasks today.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
            Username
          </label>
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
              size={20}
            />
            <input
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-yellow-400 outline-none font-bold text-black transition-all"
              placeholder="arielsmith"
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
            Email
          </label>
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
              size={20}
            />
            <input
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-yellow-400 outline-none font-bold text-black transition-all"
              type="email"
              placeholder="ariel@taskify.com"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">
            Password
          </label>
          <div className="relative">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
              size={20}
            />
            <input
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-yellow-400 outline-none font-bold text-black transition-all"
              type="password"
              placeholder="••••••••"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>
        </div>

        <button className="w-full bg-black text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all shadow-xl shadow-slate-100 disabled:bg-zinc-400">
          {loader ? "Creating..." : "Sign Up"}
          {!loader && <ArrowRight size={20} />}
        </button>

        <div className="pt-4 text-center">
          <p className="text-slate-400 font-medium">
            Already a member?{" "}
            <Link
              to="/login"
              className="text-black font-black border-b-2 border-yellow-400"
            >
              Login
            </Link>
          </p>
        </div>
      </form>

      <p className="mt-12 text-slate-300 text-xs font-bold uppercase tracking-[0.2em]">
        Privacy Policy • Terms of Service
      </p>
    </div>
  );
}
