import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { 
  Mail, Lock, EyeOff, Eye, ArrowRight, 
  CheckCircle2, Layers 
} from "lucide-react"; 
import { allRoutes } from "../routes/routes";
import { loginUser } from "../services/Users/user.services";

export default function LoginPage() {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const onFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoader(true);
      const data = await loginUser(loginData);
      if (data.status === 200) {
        toast.success("Welcome back!");
        localStorage.setItem("userToken", data.result.token);
        navigate(allRoutes.dashboard);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Invalid credentials");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-[#FDFDFD] font-sans">
      {/* Left Side - Task Management Visual */}
      <div className="hidden lg:flex w-1/2 bg-black relative overflow-hidden items-center justify-center p-16">
        {/* Subtle Yellow Glows */}
        <div className="absolute top-[-20%] right-[-10%] w-125 h-125 bg-yellow-400/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-100 h-100 bg-yellow-400/5 rounded-full blur-[100px]"></div>

        <div className="relative z-10 w-full max-w-lg">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-black font-black text-2xl shadow-[0_0_30px_rgba(250,204,21,0.2)]">
              t.
            </div>
            <span className="text-3xl font-black text-white tracking-tighter">Taskify</span>
          </div>

          <h1 className="text-6xl font-black text-white leading-[1.1] mb-8">
            Manage your <br />
            <span className="text-yellow-400">productivity.</span>
          </h1>
          <p className="text-zinc-400 text-xl mb-12 font-medium">
            The most powerful tool to organize your life and work in one place.
          </p>

          <div className="grid gap-6">
            <div className="flex items-center gap-5 p-6 bg-zinc-900/50 rounded-4xl border border-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="font-bold text-white text-lg">Smart Tracking</p>
                <p className="text-zinc-500 text-sm">Monitor your progress in real-time.</p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-zinc-900/50 rounded-4xl border border-white/5 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="font-bold text-white text-lg">Clean Workspace</p>
                <p className="text-zinc-500 text-sm">Focus on what matters without distractions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Brand */}
          <div className="flex lg:hidden items-center gap-3 mb-12 justify-center">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-black font-black text-xl">t.</div>
            <span className="text-2xl font-black text-black">Taskify</span>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-4xl font-black text-black mb-3 tracking-tight">Login</h2>
            <p className="text-slate-400 font-medium">Enter your credentials to access your dashboard.</p>
          </div>

          <form className="space-y-6" onSubmit={onFormSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="name@company.com"
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-black font-bold placeholder-slate-300 focus:bg-white focus:border-yellow-400 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 tracking-widest uppercase ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  className="block w-full pl-12 pr-12 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-black font-bold placeholder-slate-300 focus:bg-white focus:border-yellow-400 outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              disabled={loader}
              type="submit"
              className="w-full flex justify-center items-center gap-3 py-4 bg-black rounded-2xl text-white font-black text-lg hover:bg-zinc-800 transition-all shadow-xl shadow-slate-200 disabled:bg-zinc-400"
            >
              {loader ? "Logging in..." : "Sign In"}
              {!loader && <ArrowRight size={20} />}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-400 font-medium">
            New here?{" "}
            <Link to={allRoutes.signup} className="text-black font-black border-b-2 border-yellow-400 pb-0.5">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}