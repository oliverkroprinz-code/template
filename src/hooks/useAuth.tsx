// src/hooks/useAuth.ts - KORRIGIERT
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthUser, CustomerCreateDto, AuthResponse } from '../types';
import { authAPI } from '../services/api';
import { setAuthToken, setUser, getUser, clearAuth } from '../services/auth';
import { AxiosError } from 'axios';

interface AuthContextType {
    user: AuthUser | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: CustomerCreateDto) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth muss innerhalb von AuthProvider verwendet werden');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUserState] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const initAuth = () => {
            const savedUser = getUser();
            if (savedUser) {
                setUserState(savedUser);
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (email: string, password: string): Promise<void> => {
        try {
            const response: AuthResponse = await authAPI.login(email, password);

            // JETZT: response.customer hat id, name, email, role
            const authUser: AuthUser = {
                id: response.customer.id,
                name: response.customer.name, // ← RICHTIGER NAME VOM BACKEND
                email: response.customer.email,
                role: response.customer.role, // ← ROLE VOM BACKEND
                token: response.token,
            };

            setAuthToken(response.token);
            setUser(authUser);
            setUserState(authUser);
        } catch (error: unknown) {
            const axiosError = error as AxiosError<{ message?: string }>;
            throw new Error(axiosError.response?.data?.message || 'Login fehlgeschlagen');
        }
    };

    const register = async (data: CustomerCreateDto): Promise<void> => {
        try {
            const response: AuthResponse = await authAPI.register(data);

            // Direkt einloggen nach Registrierung
            const authUser: AuthUser = {
                id: response.customer.id,
                name: response.customer.name,
                email: response.customer.email,
                role: response.customer.role,
                token: response.token,
            };

            setAuthToken(response.token);
            setUser(authUser);
            setUserState(authUser);
        } catch (error: unknown) {
            const axiosError = error as AxiosError<{ message?: string }>;
            throw new Error(axiosError.response?.data?.message || 'Registrierung fehlgeschlagen');
        }
    };

    const logout = (): void => {
        clearAuth();
        setUserState(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};