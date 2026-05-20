import React from "react";
import { setAuthToken } from "@/api/axiosInstance";

const LoginPage = () => {
    const [ token, setToken ] = React.useState<string>("");

    return (
        <div className="page">
            <h1>Login Page</h1>
            <input type="text" placeholder="Enter token" onChange={(e) => setToken(e.target.value)} />
            <button onClick={() => setAuthToken(token)}>Set Token</button>
        </div>
    );
};

export default LoginPage;
