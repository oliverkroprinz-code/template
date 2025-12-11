// src/services/auth.ts - Aktualisiert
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

// Hilfsfunktion zum Extrahieren von User-Info aus JWT
export const decodeToken = (token: string): any => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        return null;
    }
};