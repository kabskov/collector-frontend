import { useState } from "react";

function Login({ login }) {
    const init = { email: "", password: ""};
    const [loginCredentials, setLoginCredentials] = useState(init);

    const performLogin = (event) => {
        event.preventDefault();
        login(loginCredentials.email, loginCredentials.password);
    }

    const onChange = (event) => {
        setLoginCredentials({ ...loginCredentials, [event.target.id]: event.target.value });
    }

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={performLogin}>
                <input type="email" placeholder="E-mail" id="email" onChange={onChange} value={loginCredentials.email} />
                <input type="password" placeholder="Password" id="password" onChange={onChange} value={loginCredentials.password} />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;