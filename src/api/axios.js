import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('fyp_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Handle 401 globally
api.interceptors.response.use(
    (res) => res,
    (err) => {
        const isLoginRequest = err.config?.url?.includes('/auth/login');
        if (err.response?.status === 401 && !isLoginRequest) {
            localStorage.removeItem('fyp_token');
            localStorage.removeItem('fyp_user');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

export default api;
