import type { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type Props = {
    children: JSX.Element;
    requiredRole?: string;
}

const ProtectedRoute = ({ children, requiredRole }: Props) => {
    const { user, isLoading } = useAuth()
    const token = localStorage.getItem("token")


    if (isLoading) {
        return <div>Loading...</div>;
    }


    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/unauthorized" replace />
    }


    return children
}

export default ProtectedRoute
