import { Link, NavLink, Outlet, useNavigate, useLocation } from "react-router";
import { useAuth } from "../auth/useAuth";
import ThemeToggle from "./ThemeToggle";
import ErrorBoundary from "./ErrorBoundary";
import styles from "./Layout.module.css";

function Layout() {
    const { isLoggedIn, userId, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    function handleLogout() {
        logout();
        navigate("/", { replace: true });
    }

    const linkClass = ({ isActive }) =>
        isActive ? `${styles.link} ${styles.active}` : styles.link;

    return (
        <div>
            <header className={styles.header}>
                <div className={styles.inner}>
                    <Link to="/" className={styles.brand}>Stensamleren</Link>

                    {isLoggedIn && (
                        <nav className={styles.nav}>
                            <NavLink to={`/users/${userId}`} end className={linkClass}>Min side</NavLink>
                            <NavLink to={`/users/${userId}/finds`} end className={linkClass}>Mine fund</NavLink>
                            <NavLink to={`/users/${userId}/new-find`} className={linkClass}>Opret fund</NavLink>
                        </nav>
                    )}

                    <div className={styles.actions}>
                        <ThemeToggle />
                        {isLoggedIn && <button onClick={handleLogout}>Log ud</button>}
                    </div>
                </div>
            </header>

            <main className={styles.main}>
                <ErrorBoundary key={location.pathname}>
                    <Outlet />
                </ErrorBoundary>
            </main>
        </div>
    );
}

export default Layout;