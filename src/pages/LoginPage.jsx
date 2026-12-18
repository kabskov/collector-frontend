import Login from "../auth/Login";
import { fetchData } from "../util/api";
import { useNavigate, Link, Navigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../auth/useAuth";
import styles from "../shared/forms.module.css";
import ErrorBanner from "../shared/ErrorBanner";

export default function LoginPage() {
    const navigate = useNavigate();
    const { saveLogin, isLoggedIn, userId } = useAuth();
    const [error, setError] = useState("");

    if (isLoggedIn) {
        return <Navigate to={`/users/${userId}`} replace />;
    }

    async function login(email, password) {
        try {
            const data = await fetchData("/auth/login", "POST", { email, password });
            saveLogin(data.token, data.userId);
            navigate(`/users/${data.userId}`);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className={styles.page}>
            <Login onLogin={login} />
            <ErrorBanner errorMessage={error} />
            <Link to={`/users/register`} className={styles.link}>Opret bruger</Link>
        </div>
    );
}