// src/types/index.ts
export interface Customer {
    id: number;
    name: string;
    email: string;
    phone?: string;
    optInEmail: boolean;
    optInEmailDateTime?: string;
    website?: Website;
}

export interface Website {
    id: number;
    customer: Customer;
    hasDemo: boolean;
    hasProd: boolean;
    devUrl?: string;
    demoUrl?: string;
    prodUrl?: string;
    lastUpdate: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    token: string;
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
}