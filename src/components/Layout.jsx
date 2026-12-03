// Fælles layout (header, footer...) og Outlet, som alle sider (undtagen måske login) deler.
import { Link, Outlet } from "react-router";

function Layout() {
    return (
        <div>
            <header>
                <nav>
                    <Link to="/">Forside</Link>
                    <Link to="users/:userId/finds">Mine fund</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;