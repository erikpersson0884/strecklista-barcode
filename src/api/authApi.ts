import { ApiGroupClient, apiClientLoginResponse } from "@/schemas/api";
import api from "./axiosInstance";

export const authApi = {
    // Login via OAuth2 Client Credentials Flow
    clientLogin: async (): Promise<{token: string, client: Partial<Client>}> => {
        try {
            const body = {
                grant_type: "client_credentials",
                client_id: import.meta.env.VITE_STRECKLISTA_CLIENT_ID,
                client_secret: import.meta.env.VITE_STRECKLISTA_CLIENT_SECRET,
            };

            const response = await api.post("/oauth2/token", body);
            const parsed = apiClientLoginResponse.safeParse(response.data)

            if (!parsed.success)  {
                throw new Error("Failed to parse group members " + parsed.error);
            }
            const token: string = parsed.data.access_token
            const client: Partial<Client> = {
                id: parsed.data.client.id, 
                displayName: parsed.data.client.displayName
            }
            return {token, client}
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
