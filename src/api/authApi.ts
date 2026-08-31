import api from "./axiosInstance";

export const authApi = {
    login: async (): Promise<string> => {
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
};

export default authApi;
