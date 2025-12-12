// src/types/index.ts - KORRIGIERT
export interface Customer {
    id: number;
    name: string;
    email: string;
    phone?: string;
    optInEmail: boolean;
    optInEmailDateTime?: string;
    website?: Website;
    role?: string;
}

export interface Website {
    id: number;
    customer?: Customer;
    hasDemo: boolean;
    hasProd: boolean;
    devUrl?: string;
    demoUrl?: string;
    prodUrl?: string;
    lastUpdate: string;
}

// NEU: CustomerAuthDto für Login/Register Response
export interface CustomerAuthDto {
    id: number;
    name: string;
    email: string;
    role: string; // 'USER', 'ADMIN', 'MANAGER'
}

// NEU: AuthUser MIT role
export interface AuthUser extends CustomerAuthDto {
    token: string;
}

// NEU: AuthResponse MIT customer
export interface AuthResponse {
    token: string;
    customer: CustomerAuthDto; // ← customer statt userId!
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData extends LoginCredentials {
    name: string;
    phone?: string;
    optInEmail: boolean;
    confirmPassword: string;
}

export interface CustomerDto {
    id: number;
    name: string;
    email: string;
    phone?: string;
    optInEmail: boolean;
    optInEmailDateTime?: string;
    hasDemo?: boolean;
    hasProd?: boolean;
    role?: string;
}

// Neue DTOs für Backend
export interface CreateWebsiteDto {
    name: string;
    hasDemo: boolean;
    hasProd: boolean;
}

export interface CustomerCreateDto {
    name: string;
    email: string;
    phone?: string;
    password: string;
    optInEmail: boolean;
    optInEmailDateTime?: string;
    role?: string;
}

export interface WebsiteDto {
    id?: number;
    customerId?: number;
    hasDemo: boolean;
    hasProd: boolean;
    lastUpdate: string;
}

export interface CustomerUpdateDto {
    name: string;
    email: string;
    phone: string | null;
    optInEmail: boolean;
    optInEmailDateTime: string;
}

export interface AdminCustomerUpdateDto {
    name: string;
    email: string;
    phone: string | null;
    optInEmail: boolean;
    optInEmailDateTime: string;
    role: string | null;
}