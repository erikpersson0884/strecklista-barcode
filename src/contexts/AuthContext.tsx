import { createContext, useContext, useState, useEffect } from "react";
import authApi from "../api/authApi";
import { setAuthToken as setAuthTokenInAxios } from "../api/axiosInstance";

interface AuthContextType {
    isLoggingIn: boolean;
    isAuthenticated: boolean;
    logout: () => void;
    login: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [ isLoggingIn , setIsLoggingIn ] = useState<boolean>(true);
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("authToken"));
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);


    useEffect(() => {
        const fetchUser = async () => {
            if (!token) {
                setIsAuthenticated(false);
                localStorage.removeItem("authToken");
                return;
            }
            try {
                setAuthTokenInAxios(token);
                setIsAuthenticated(true);
                localStorage.setItem("authToken", token);
            } catch (error) {
                console.error("Error fetching the current user:", error);
                setIsAuthenticated(false);
                setToken(null);
            } finally {
                setIsLoggingIn(false);
            }
        };


        fetchUser();
    }, [token]); // Ensure it refetches user when token changes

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
