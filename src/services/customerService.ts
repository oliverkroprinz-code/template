import axios from 'axios';

const API_BASE = 'http://localhost:8080/api/customers';

export interface Customer {
    id: number;
    name: string;
    hasDemo: boolean;
    hasProd: boolean;
    demoUrl?: string;
    prodUrl?: string;
}

export const getAllCustomers = (id?: number, name?: string) =>
    axios.get<Customer[]>(API_BASE, { params: { id, name } }).then(res => res.data);

export const getCustomerById = (id: number) =>
    axios.get<Customer>(`${API_BASE}/${id}`).then(res => res.data);

export const updateCustomer = (id: number, customer: Customer) =>
    axios.put(`${API_BASE}/${id}`, customer).then(res => res.data);

export const deleteCustomer = (id: number) =>
    axios.delete(`${API_BASE}/${id}`).then(res => res.data);

export const deployCustomer = (id: number) =>
    axios.put(`${API_BASE}/deploy/${id}`).then(res => res.data);
