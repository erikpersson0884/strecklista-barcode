import { createContext, useContext, useState, useEffect } from "react";
import authApi from "../api/authApi";
import { setAuthToken as setAuthTokenInAxios } from "../api/axiosInstance";
import { useNotificationContext } from "./NotificationContext";

interface AuthContextType {
    isLoggingIn: boolean;
    isAuthenticated: boolean;
    authenticatedAs: User | Partial<Client> | null;
    logout: () => void;

    clientLogin: (rememberMe?: boolean) => Promise<void>;

    userAuthenticate: () => void;
    exchangeCodeForToken: (code: string) => Promise<void>;

}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { notify } = useNotificationContext();

    const [ isLoggingIn , setIsLoggingIn ] = useState<boolean>(true);
    const [ isAuthenticated, setIsAuthenticated ] = useState<boolean>(false);
    const [ authenticatedAs, setAuthenticatedAs ] = useState<User | Partial<Client> | null>(null);

    const handleTokenUpdate = (token: string) => {
        try {
            const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
            if (!payload.exp) {
                setIsLoggingIn(false);
                return;
            }

            const currentTime = Math.floor(Date.now() / 1000);
            const timeUntilExpiry = (payload.exp - currentTime) * 1000;

            if (timeUntilExpiry <= 0) {
                logout();
                setIsLoggingIn(false);
                return;
            }

            setAuthTokenInAxios(token);
            setIsAuthenticated(true);
            localStorage.setItem("authToken", token);
            setIsLoggingIn(false);

            const warningTimeMs = 2 * 60 * 1000;
            const warningTimer = setTimeout(() => {
                notify(`Session will expire in ${warningTimeMs / 60000} min`, "info");
            }, timeUntilExpiry - warningTimeMs);

            const logoutTimer = setTimeout(() => {
                notify("Session expired. Please log in again.", "info");
                logout();
            }, timeUntilExpiry);

            return () => {
                clearTimeout(warningTimer);
                clearTimeout(logoutTimer);
            };
        } catch (err) {
            console.error('Error parsing token for auto-logout', err);
            logout();
            setIsLoggingIn(false);
        }
    };
    
    useEffect(() => { // Check for token in localStorage on mount
        const checkForToken = async () => {
            const storedToken: string | null = localStorage.getItem('authToken');
            const rememberMe: boolean = localStorage.getItem('rememberMe') === 'true';

            if (storedToken) {handleTokenUpdate(storedToken);
            } else if (rememberMe) {
                clientLogin();
                notify("Jag kom ihåg dig kompis!", "info");
            }
        }

        checkForToken();
    }, []);

    const setRememberMe = (value: boolean) => {
        localStorage.setItem('rememberMe', value.toString());
    }


    const clientLogin = async (rememberMe?: boolean): Promise<void> => {
        try {
            setIsLoggingIn(true);
            const {token, client}: {token: string, client: Partial<Client>} = await authApi.clientLogin();
            setAuthenticatedAs(client);
            handleTokenUpdate(token);
            if (rememberMe === true) localStorage.setItem('rememberMe', 'true');
        } catch (error) {
            console.error("Error exchanging code for token", error);
            notify("Login failed. Please try again\n" + error, "error");
        } finally {
            setIsLoggingIn(false);
        }
    };


    // Login via OAuth2 Authorization Code Flow
    const userAuthenticate = async (): Promise<void> => {
        authApi.userAuthenticate();
    };

    const exchangeCodeForToken = async (code: string): Promise<void> => {
        try {
            setIsLoggingIn(true);
            const { token, user } = await authApi.userLogin(code);
            handleTokenUpdate(token);
            setAuthenticatedAs(user);
        } catch (error) {
            console.error("Error exchanging code for token", error);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const logout = (): void => {
        console.log("Logging out");
        setAuthenticatedAs(null);
        setIsAuthenticated(false);
        setAuthTokenInAxios(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("rememberMe");
    };

    return (
        <AuthContext.Provider value={{ 
            isLoggingIn, 
            isAuthenticated, 
            authenticatedAs,
            logout, 
            clientLogin,
            userAuthenticate,
            exchangeCodeForToken,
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
