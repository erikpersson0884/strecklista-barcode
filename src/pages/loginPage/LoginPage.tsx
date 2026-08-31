import React, {useEffect} from "react";
import './LoginPage.css';
import { useAuth } from "../../contexts/AuthContext";
import { Navigate } from "react-router-dom";


const LoginPage: React.FC = () => {
    const { clientLogin, userAuthenticate, isAuthenticated } = useAuth();
    const [ hasTried, setHasTried ] = React.useState<boolean>(false);

    // useEffect(() => {
    //     if ( !isAuthenticated && !hasTried) {
    //         setHasTried(true);
    //         login();
    //     }
    // }, [isAuthenticated, hasTried, login]);


    if (isAuthenticated) {
        return <Navigate to="/" />;
    }

    return (
        <div className="login-page page">
            <h1>Login Page</h1>
            <button onClick={clientLogin}>Login via Client</button>
            <button onClick={userAuthenticate}>User login via Gamma</button>
        </div>
    );
};

export default LoginPage;
