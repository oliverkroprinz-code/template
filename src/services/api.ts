// src/services/api.ts
import axios from 'axios';
import { Customer, Website, CustomerDto } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor für Auth Token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response Interceptor für Error Handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: async (email: string, password: string) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (data: any) => {
        const response = await api.post('/auth/register', data);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};

export const customerAPI = {
    getCustomer: async (): Promise<Customer> => {
        const response = await api.get('/customers/me');
        return response.data;
    },

    updateCustomer: async (id: number, data: Partial<Customer>): Promise<Customer> => {
        const response = await api.put(`/customers/${id}`, data);
        return response.data;
    },

    getAllCustomers: async (): Promise<CustomerDto[]> => {
        const response = await api.get('/customers');
        return response.data;
    },
};

export const websiteAPI = {
    createWebsite: async (data: Partial<Website>): Promise<Website> => {
        const response = await api.post('/websites', data);
        return response.data;
    },

    getWebsite: async (id: number): Promise<Website> => {
        const response = await api.get(`/websites/${id}`);
        return response.data;
    },

    updateWebsite: async (id: number, data: Partial<Website>): Promise<Website> => {
        const response = await api.put(`/websites/${id}`, data);
        return response.data;
    },

    deleteWebsite: async (id: number): Promise<void> => {
        await api.delete(`/websites/${id}`);
    },

    toggleDemo: async (id: number, hasDemo: boolean): Promise<Website> => {
        const response = await api.patch(`/websites/${id}/demo`, { hasDemo });
        return response.data;
    },

    toggleProd: async (id: number, hasProd: boolean): Promise<Website> => {
        const response = await api.patch(`/websites/${id}/prod`, { hasProd });
        return response.data;
    },
};

export default api;