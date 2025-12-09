// src/services/auth.ts
import { AuthUser } from '../types';

export const setAuthToken = (token: string): void => {
    localStorage.setItem('token', token);
};

export const getAuthToken = (): string | null => {
    return localStorage.getItem('token');
};

export const setUser = (user: AuthUser): void => {
    localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = (): AuthUser | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

export const clearAuth = (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};