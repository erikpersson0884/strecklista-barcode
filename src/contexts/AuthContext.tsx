import { createContext, useContext, useState, useEffect } from "react";
import authApi from "../api/authApi";
import { setAuthToken as setAuthTokenInAxios } from "../api/axiosInstance";
import { useNotificationContext } from "./NotificationContext";

interface AuthContextType {
    isLoggingIn: boolean;
    isAuthenticated: boolean;
    logout: () => void;
    login: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { notify } = useNotificationContext();

    const [ isLoggingIn , setIsLoggingIn ] = useState<boolean>(true);
    const [ token, setToken ] = useState<string | null>(null);
    const [ isAuthenticated, setIsAuthenticated ] = useState<boolean>(false);

     useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        if (!storedToken) return;

        try {
            const payload = JSON.parse(atob(storedToken.split('.')[1]));
            if (!payload.exp) return;

            const currentTime = Math.floor(Date.now() / 1000);
            const timeUntilExpiry = (payload.exp - currentTime) * 1000; // ms

            if (timeUntilExpiry <= 0) {
                logout();
                return;
            } else {
                setToken(storedToken);
                setIsAuthenticated(true);
                setAuthTokenInAxios(storedToken);
            }

            // Set a timer to warn the user shortly before token expires
            const warningTime = 2 * 60 * 1000; // 2 minutes before expiry
            const warningTimer = setTimeout(() => {
                notify(`Session will expire in ${warningTime} min`, "info");
            }, timeUntilExpiry - warningTime);

            // Set a timer to logout automatically when token expires
            const wasLoggedOutTimer = setTimeout(() => {
                notify("Session expired. Please log in again.", "info");
                logout();
            }, timeUntilExpiry);

            return () => {
                clearTimeout(warningTimer);
                clearTimeout(wasLoggedOutTimer);
            };

        } catch (err) {
            console.error('Error parsing token for auto-logout', err);
            logout();
        }
    }, []);


    const login = async (): Promise<void> => {
        try {
            setIsLoggingIn(true);
            const token = await authApi.login();
            setToken(token);
            setIsAuthenticated(true);
            localStorage.setItem("authToken", token);
        } catch (error) {
            console.error("Error exchanging code for token", error);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const logout = (): void => {
        console.log("Logging out");
        setToken(null);
        setIsAuthenticated(false);
        localStorage.removeItem("authToken");
    };

    return (
        <AuthContext.Provider value={{ 
            isLoggingIn, 
            isAuthenticated, 
            logout, 
            login,
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
