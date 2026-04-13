import axios from 'axios';

export const axiosInstance = axios.create({
    baseURL: "/api",
});

export const setAuthToken = async (token: string | null): Promise<void> => {
    if (token) {
        axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete axiosInstance.defaults.headers.common['Authorization'];
    }
};

export const token: string | null = localStorage.getItem('authToken');
if (token) setAuthToken(token);

export default axiosInstance;