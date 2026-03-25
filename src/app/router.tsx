import { createBrowserRouter, Navigate } from "react-router-dom";
import { HomePage } from "../components/HomePage";
import { LoginPage } from "../components/LoginPage";
import { ProtectedRoute } from "../components/ProtectedRoute";

export const router = createBrowserRouter([
	{
		path: "/login",
		element: <LoginPage />,
	},
	{
		element: <ProtectedRoute />,
		children: [
			{
				path: "/",
				element: <Navigate to="/dashboard" replace />,
			},
			{
				path: "/dashboard",
				element: <HomePage />,
			},
		],
	},
	{
		path: "*",
		element: <Navigate to="/login" replace />,
	},
]);
