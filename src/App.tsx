import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { allRoutes } from "./routes/routes";
import { getToken } from "./services/Users/user.services";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = getToken();
    // Only redirect if at the root path to avoid loop
    if (location.pathname === "/") {
      if (token) {
        navigate(allRoutes.dashboard);
      } else {
        navigate(allRoutes.login);
      }
    }
  }, [navigate, location.pathname]);

  return (
    <div className="antialiased selection:bg-indigo-100 selection:text-indigo-700">
      <ToastContainer
        position="bottom-right" // Modern dashboards usually place toasts at bottom-right
        autoClose={3000}
        hideProgressBar
        theme="light"
        toastClassName="!rounded-2xl !shadow-xl !border !border-slate-100 !p-4"
      />
      <Outlet />
    </div>
  );
}

export default App;