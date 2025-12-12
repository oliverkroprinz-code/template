// src/components/Customer/Dashboard.tsx - Aktualisiert
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import CustomerInfo from './CustomerInfo';
import WebsiteManager from './WebsiteManager';
import { customerAPI } from '../../services/api';
import toast from 'react-hot-toast';
import {
    UserCircleIcon,
    GlobeAltIcon,
    ShieldCheckIcon,
    CalendarIcon,
    ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { Customer, Website } from '../../types';

const Dashboard: React.FC = () => {
    const { user, loading: authLoading } = useAuth();
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!authLoading && user) {
            fetchCustomerData();
        }
    }, [authLoading, user]);

    const fetchCustomerData = async (): Promise<void> => {
        try {
            // user.id ist die customerId vom Login!
            if (user?.id) {
                const detailedCustomer = await customerAPI.getCustomerById(user.id);
                setCustomer(detailedCustomer);
            } else {
                console.log(JSON.parse(localStorage.getItem('user') as string));
                toast.error('Kunde nicht gefunden');
            }
        } catch (error: any) {
            toast.error('Fehler beim Laden der Kundendaten');
        } finally {
            setLoading(false);
        }
    };
    const handleCustomerUpdate = (updatedCustomer: Customer): void => {
        setCustomer(updatedCustomer);
    };

    const handleWebsiteUpdate = (updatedWebsite: Website): void => {
        if (customer) {
            setCustomer({
                ...customer,
                website: updatedWebsite
            });
        }
    };

    const handleWebsiteDelete = (): void => {
        if (customer) {
            setCustomer({
                ...customer,
                website: undefined
            });
        }
    };

    if (authLoading || loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!customer) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-yellow-700">
                                Keine Kundendaten gefunden. Bitte kontaktieren Sie den Administrator.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Dashboard Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600 mt-2">Willkommen zurück, {customer.name}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Kundennummer</p>
                            <p className="font-mono font-bold text-primary-600">#{customer.id}</p>
                            {customer.role && (
                                <p className="text-xs text-gray-500 capitalize">{customer.role.toLowerCase()}</p>
                            )}
                        </div>
                        <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <UserCircleIcon className="h-7 w-7 text-primary-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <UserCircleIcon className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-900">Kundenstatus</h3>
                            <p className="text-gray-600">
                                {customer.optInEmailDateTime
                                    ? `Aktiv seit ${new Date(customer.optInEmailDateTime).getFullYear()}`
                                    : 'Aktiv'
                                }
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <GlobeAltIcon className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-900">Websites</h3>
                            <p className="text-gray-600">{customer.website ? '1 aktiv' : 'Keine'}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <ShieldCheckIcon className="h-6 w-6 text-purple-600" />
                            </div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-900">Sicherheit</h3>
                            <p className="text-gray-600">JWT Authentifizierung</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <CustomerInfo
                        customer={customer}
                        onUpdate={handleCustomerUpdate}
                    />
                </div>
                <div>
                    <WebsiteManager
                        customer={customer}
                        onUpdate={handleWebsiteUpdate}
                        onDelete={handleWebsiteDelete}
                    />
                </div>
            </div>

            {/* Recent Activity */}
            <div className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Letzte Aktivitäten</h3>
                <div className="space-y-4">
                    {customer.optInEmailDateTime && (
                        <div className="flex items-center">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                <CalendarIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="font-medium">Konto erstellt</p>
                                <p className="text-sm text-gray-500">
                                    {new Date(customer.optInEmailDateTime).toLocaleDateString('de-DE')}
                                </p>
                            </div>
                        </div>
                    )}
                    {customer.website && (
                        <div className="flex items-center">
                            <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                <GlobeAltIcon className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="font-medium">Website aktiv</p>
                                <p className="text-sm text-gray-500">
                                    Letztes Update: {new Date(customer.website.lastUpdate).toLocaleDateString('de-DE')}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;