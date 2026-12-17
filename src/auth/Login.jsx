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
                <input type="email" placeholder="E-mail" id="email" onChange={onChange} value={loginCredentials.email} />
                <input type="password" placeholder="Password" id="password" onChange={onChange} value={loginCredentials.password} />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;