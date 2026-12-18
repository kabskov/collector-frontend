import { useState } from "react";
import styles from "../shared/forms.module.css";
import ErrorBanner from "../shared/ErrorBanner";

function UserForm({ onCreateUser, apiError }) {
    const init = { name: "", email: "", password: "" };
    const [user, setUser] = useState(init);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (user.password !== confirmPassword) {
            setError("Adgangskoderne er ikke ens!");
            return;
        }

        setError("");
        onCreateUser(user.name, user.email, user.password);
    }

    const onChange = (event) => {
        setUser({ ...user, [event.target.id]: event.target.value });
    }

    return (
        <div className={styles.card}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label htmlFor="name">Navn</label>
                <input type="text" id="name" onChange={onChange} value={user.name} required />
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" onChange={onChange} value={user.email} required />
                <label htmlFor="password">Adgangskode</label>
                <input type="password" id="password" autoComplete="new-password" onChange={onChange} value={user.password} required />
                <label htmlFor="confirmPassword">Gentag adgangskode</label> 
                <input type="password" id="confirmPassword" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
                <button type="submit">Opret bruger</button>
            </form>
            <ErrorBanner errorMessage={error || apiError} />
        </div>
    );
}

export default UserForm;