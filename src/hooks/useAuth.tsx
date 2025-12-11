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

            // User-Informationen aus dem Token extrahieren oder separat laden
            const userInfo = await fetchUserInfo(response.token);
            const authUser: AuthUser = {
                id: userInfo.id,
                name: userInfo.name,
                email: userInfo.email,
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

    const fetchUserInfo = async (token: string) => {
        try {
            // Hier könnten Sie den /api/customers/me Endpoint nutzen
            // Für jetzt geben wir Mock-Daten zurück
            const email = JSON.parse(atob(token.split('.')[1])).email;
            return {
                id: 1,
                name: email.split('@')[0],
                email: email
            };
        } catch (error) {
            throw new Error('Benutzerinformationen konnten nicht geladen werden');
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