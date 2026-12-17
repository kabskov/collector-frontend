import { Navigate, Outlet } from "react-router";
import { useAuth } from "./useAuth";
import CategoryProvider from "../categories/CategoryProvider";

function ProtectedRoute() {
    const { isLoggedIn } = useAuth();

    if (!isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    return (
        <CategoryProvider>
            <Outlet />
        </CategoryProvider>
    );
}

export default ProtectedRoute;