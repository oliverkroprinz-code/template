// src/hooks/useAuth.ts - Aktualisiert
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthUser, CustomerCreateDto } from '../types';
import { authAPI } from '../services/api';
import { setAuthToken, setUser, getUser } from '../services/auth';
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
            const response = await authAPI.login(email, password);

            // JETZT: response hat userId (vom Backend)
            const authUser: AuthUser = {
                id: response.userId,  // ← DIE ECHTE CUSTOMER-ID!
                name: email.split('@')[0],  // Name aus Email
                email: email,
                token: response.token,
            };

            setAuthToken(response.token);
            setUser(authUser);       // ← Speichert User in localStorage
            setUserState(authUser);  // ← Setzt State
        } catch (error: unknown) {
            const axiosError = error as AxiosError<{ message?: string }>;
            throw new Error(axiosError.response?.data?.message || 'Login fehlgeschlagen');
        }
    };

    const register = async (data: CustomerCreateDto): Promise<void> => {
        try {
            const response = await authAPI.register(data);

            // User nach Registrierung automatisch einloggen
            await login(data.email, data.password);
        } catch (error: unknown) {
            const axiosError = error as AxiosError<{ message?: string }>;
            throw new Error(axiosError.response?.data?.message || 'Registrierung fehlgeschlagen');
        }
    };

    const logout = (): void => {
        authAPI.logout();
        setUserState(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};