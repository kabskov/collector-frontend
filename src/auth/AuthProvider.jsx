import { useState } from "react";
import { AuthContext } from "./useAuth";

function isExpired(token) {
    try {
        const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64));
        return payload.exp * 1000 < Date.now();
    } catch {
        return true;
    }
}

function getValidToken() {
    const saved = localStorage.getItem("jwt");
    if (saved === null) return null;

    if (isExpired(saved)) {
        localStorage.removeItem("jwt");
        localStorage.removeItem("userId");
        return null;
    }
    return saved;
}

export default function AuthProvider({ children }) {
    const [token, setToken] = useState(getValidToken);
    const [userId, setUserId] = useState(() => (token ? localStorage.getItem("userId") : null));

    function saveLogin(newToken, newUserId) {
        localStorage.setItem("jwt", newToken);
        localStorage.setItem("userId", newUserId);
        setToken(newToken);
        setUserId(newUserId);
    }

    function logout() {
        localStorage.removeItem("jwt");
        localStorage.removeItem("userId");
        setToken(null);
        setUserId(null);
    }

    const isLoggedIn = token !== null;

    return (
        <AuthContext.Provider value={{ token, userId, isLoggedIn, saveLogin, logout }}>
            {children}
        </AuthContext.Provider>
    );
}