import App from "../App"
import { createBrowserRouter } from "react-router"
import LoginPage from "../pages/Login"
import SignUpPage from "../pages/Signup"
import Dashboard from "../pages/Dashboard"

export const allRoutes ={
    login : "/login",
    signup : "/signup",
    dashboard : "/dashboard"
}


//Routes
export const routes =createBrowserRouter ([
    {
        path: "/",
        Component:App,
        children: [
            {
                path: allRoutes.login,
                Component : LoginPage
            },
            {
                path: allRoutes.signup,
                Component: SignUpPage
            },
            {
                path: allRoutes.dashboard,
                Component: Dashboard
            },
        ]
    }
])