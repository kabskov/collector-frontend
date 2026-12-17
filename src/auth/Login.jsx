import { useState } from "react";
import styles from "../shared/forms.module.css";

function Login({ onLogin }) {
    const init = { email: "", password: ""};
    const [loginCredentials, setLoginCredentials] = useState(init);

    const performLogin = (event) => {
        event.preventDefault();
        onLogin(loginCredentials.email, loginCredentials.password);
    }

    const onChange = (event) => {
        setLoginCredentials({ ...loginCredentials, [event.target.id]: event.target.value });
    }

    return (
        <div className={styles.card}>
            <h2>Login</h2>
            <form onSubmit={performLogin} className={styles.form}>
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" autoComplete="email" onChange={onChange} value={loginCredentials.email} />
                <label htmlFor="password">Adgangskode</label>
                <input type="password" id="password" autoComplete="current-password" onChange={onChange} value={loginCredentials.password} />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;