import React, {useEffect} from "react";
import './LoginPage.css';
import { useAuth } from "../../contexts/AuthContext";
import { Navigate } from "react-router-dom";


const LoginPage: React.FC = () => {
    const { clientLogin, userAuthenticate, isAuthenticated } = useAuth();
    const [ hasTried, setHasTried ] = React.useState<boolean>(false);
    const [ rememberMe, setRememberMe ] = React.useState<boolean>(localStorage.getItem('rememberMe') === 'true');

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
            <h1>Logga in</h1>
            <button onClick={() => clientLogin(rememberMe)}>Logga in via klient</button>
            <button onClick={userAuthenticate}>Inloggning via Gamma</button>
            <div className="remember-me">
                <label htmlFor="rememberMeInput">Kom ihåg mig</label>
                <label className="switch">
                    <input
                        id="rememberMeInput"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <span className="slider"></span>
                </label>
            </div>
        </div>
    );
};

export default LoginPage;
