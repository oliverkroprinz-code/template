import axios from 'axios';

export interface Customer {
    id: number;
    name: string;
    email: string;                  // neu
    phone?: string;                 // neu
    hasDemo: boolean;
    hasProd: boolean;
    optInEmail: boolean;            // neu
    optInEmailDateTime?: string;    // neu: Zeitpunkt der Einwilligung (ISO String)
    devUrl?: string;
    demoUrl?: string;
    prodUrl?: string;
}

const API_BASE = 'http://localhost:8080/api/customers';

export const getAllCustomers = (id?: number, name?: string) =>
    axios.get<Customer[]>(API_BASE, { params: { id, name } }).then(res => res.data);

export const getCustomerById = (id: number) =>
    axios.get<Customer>(`${API_BASE}/${id}`).then(res => res.data);

export const createCustomer = (customer: Partial<Customer>) =>
    axios.post<Customer>(API_BASE, customer).then(res => res.data);

export const updateCustomer = (id: number, customer: Customer) =>
    axios.put<Customer>(`${API_BASE}/${id}`, customer).then(res => res.data);

export const deleteCustomer = (id: number) =>
    axios.delete(`${API_BASE}/${id}`).then(res => res.data);

// --- neue Deploy-Methoden ---
export const deployDev = (id: number) =>
    axios.put(`${API_BASE}/deploy/${id}/DEV`).then(res => res.data);

export const deployDemo = (id: number) =>
    axios.put(`${API_BASE}/deploy/${id}/DEMO`).then(res => res.data);

export const deployProd = (id: number) =>
    axios.put(`${API_BASE}/deploy/${id}/PROD`).then(res => res.data);
