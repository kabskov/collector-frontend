import { useNavigate, Link } from "react-router";
import UserForm from "../users/UserForm";
import { fetchData } from "../util/api";
import { useState } from "react";
import styles from "../shared/forms.module.css";

function RegisterUserPage() {
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function createUser(name, email, password) {
        try {
            await fetchData("/users", "POST", { name, email, password });
            navigate("/");
        } catch (err) {
            setError(err.message);
        }

    }

    return (
        <div className={styles.page}>
            <h1>Opret bruger</h1>
            <UserForm onCreateUser={createUser} />
            {error && <p className={styles.error}>{error}</p>}
            <Link to={"/"} className={styles.link}>Har du allerede en bruger? Log ind her.</Link>
        </div>
    );
}

export default RegisterUserPage;