import { useState } from "react";
import { useNavigate } from "react-router";
import { fetchData } from "../util/api";

function UserForm() {
    const init = { name: "", email: "", password: "" };
    const [user, setUser] = useState(init);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSubmit(event) {
        setError("");
        event.preventDefault();

        if (user.password !== confirmPassword) {
            setError("Adgangskoderne er ikke ens");
            return;
        }

        try {
            await fetchData("/users", "POST", user);
            navigate("/");
        } catch(err) {
            setError(err.message);
        }
    }

    const onChange = (event) => {
        setUser({ ...user, [event.target.id]: event.target.value });
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Navn</label>
                <input type="text" id="name" onChange={onChange} value={user.name} required />
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" onChange={onChange} value={user.email} required />
                <label htmlFor="password">Adgangskode</label>
                <input type="password" id="password" onChange={onChange} value={user.password} required />
                <label htmlFor="confirmPassword">Gentag adgangskode</label> 
                <input type="password" id="confirmPassword" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
                <button type="submit">Opret bruger</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
}

export default UserForm;