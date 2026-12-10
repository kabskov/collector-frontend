import Login from "../components/Login";
import { fetchData } from "../util/api";
import { useNavigate, Link } from "react-router";
import { useState } from "react";

function Frontpage() {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    async function login(email, password) {
        try {
            const data = await fetchData("/auth/login", "POST", { email, password });
            localStorage.setItem("jwt", data.token);
            const userId = data.userId; // String er ikke nødvendig, fordi template literals (nedenunder) laver det om til String.
            navigate(`/users/${userId}`);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <>
        <Login login={login} />
        {error && <p>{error}</p>}
        <Link to={`/users/register`}>Opret bruger</Link>
        </>
    );
}

export default Frontpage;