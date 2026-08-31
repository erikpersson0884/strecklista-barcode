import api from "./axiosInstance";

export const authApi = {
    // Login via OAuth2 Client Credentials Flow
    clientLogin: async (): Promise<string> => {
        try {
            const body = {
                grant_type: "client_credentials",
                client_id: import.meta.env.VITE_STRECKLISTA_CLIENT_ID,
                client_secret: import.meta.env.VITE_STRECKLISTA_CLIENT_SECRET,
            };

            const response = await api.post("/oauth2/token", body, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            return response.data.access_token;
        } catch (error: any) {
            console.error("Login failed:", error.response?.data || error.message);
            throw new Error(
                error.response?.data?.error?.message ||
                error.response?.data?.message ||
                error.message ||
                "Login failed, no additional error information available."
            );
        }
    },

    // Login via OAuth2 Authorization Code Flow
    userAuthenticate: async () => {
        const authenticationUrl = (__API_BASE__ + "/oauth2/authorize");
        window.location.href = authenticationUrl;
    },
    userLogin: async (code: string): Promise<{ token: string; user: User }> => {
        try {
            const body = {
                "grant_type": "authorization_code",
                "code": code,
            }
            const response = await api.post(`/oauth2/token`, body);
            return {
                token: response.data.access_token,
                user: response.data.user,
            };
        } catch (error: any) {
            throw new Error(error.response?.data?.message || "Login failed");
        }
    }
};

export default authApi;
