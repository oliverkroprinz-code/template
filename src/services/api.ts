// src/services/api.ts - Komplett aktualisiert
import axios from 'axios';
import {
    Customer,
    Website,
    CustomerDto,
    CreateWebsiteDto,
    CustomerCreateDto,
    CustomerUpdateDto,
    AdminCustomerUpdateDto,
    AuthResponse
} from '../types';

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
    login: async (email: string, password: string): Promise<AuthResponse> => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (data: CustomerCreateDto): Promise<AuthResponse> => {
        const response = await api.post('/auth/register', {
            ...data,
            optInEmailDateTime: new Date().toISOString()
        });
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

    getCustomerById: async (id: number): Promise<Customer> => {
        const response = await api.get(`/customers/${id}`);
        return response.data;
    },

    // Normale Update-Funktion - entspricht CustomerUpdateDto im Backend
    updateCustomer: async (id: number, data: CustomerUpdateDto): Promise<Customer> => {
        const response = await api.put(`/customers/${id}`, data);
        return response.data;
    },

    // Admin Update - EXAKT wie AdminCustomerUpdateDto
    updateCustomerAsAdmin: async (id: number, data: AdminCustomerUpdateDto): Promise<Customer> => {
        const response = await api.put(`/customers/${id}/admin`, data);
        return response.data;
    },

    getAllCustomers: async (id?: number, name?: string): Promise<CustomerDto[]> => {
        const params = new URLSearchParams();
        if (id) params.append('id', id.toString());
        if (name) params.append('name', name);

        const response = await api.get('/customers', { params });
        return response.data;
    },

    deleteCustomer: async (id: number): Promise<void> => {
        await api.delete(`/customers/${id}`);
    },

    deployWebsite: async (id: number, system: string): Promise<void> => {
        await api.put(`/customers/deploy/${id}/${system}`);
    },

    deleteCustomerWebsite: async (id: number, environments?: string[]): Promise<void> => {
        const params = environments ? { environments } : {};
        await api.delete(`/customers/${id}/website`, { params });
    },

    createWebsite: async (id: number, data: CreateWebsiteDto): Promise<Website> => {
        const response = await api.post(`/customers/${id}/website/create`, data);
        return response.data;
    },

    attachWebsite: async (customerId: number, websiteId: number): Promise<Website> => {
        const response = await api.post(`/customers/${customerId}/website/attach/${websiteId}`);
        return response.data;
    },

    getCustomerWebsite: async (id: number, type: string): Promise<string> => {
        const response = await api.get(`/customers/${id}/website`, {
            params: { type },
            headers: { Accept: 'text/html' }
        });
        return response.data;
    }
};

export const websiteAPI = {
    createWebsite: async (data: CreateWebsiteDto): Promise<Website> => {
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