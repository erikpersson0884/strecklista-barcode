import React from "react";
import { useAuth } from "../../contexts/AuthContext";


const LoginPage: React.FC = () => {
    const { login } = useAuth();

    return (
        <div className="page">
            <h1>Login Page</h1>
            <button onClick={login}>Login</button>
        </div>
    );
};

export default LoginPage;
