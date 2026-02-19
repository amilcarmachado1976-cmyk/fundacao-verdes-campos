import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config: any) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    register: (data: any) => api.post('/auth/register', data),
    login: (data: any) => api.post('/auth/login', data),
    getProfile: () => api.get('/auth/profile'),
};

export const paymentService = {
    initiate: (data: {
        amount: number;
        provider: string;
        phoneNumber: string;
        description: string;
        userId?: string;
    }) => api.post('/payments/initiate', data),
    getMyPayments: () => api.get('/payments/my-payments'),
};

export const chatService = {
    saveLog: (data: any) => api.post('/chatlogs', data),
    getAIResponse: (message: string, history: any[]) => api.post('/ai/chat', { message, history }),
};

export default api;
