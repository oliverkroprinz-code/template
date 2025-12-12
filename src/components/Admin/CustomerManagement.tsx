// src/components/Admin/CustomerManagement.tsx - NUR MANAGER GELB
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { customerAPI } from '../../services/api';
import toast from 'react-hot-toast';
import {
    MagnifyingGlassIcon,
    UserCircleIcon,
    EnvelopeIcon,
    PhoneIcon,
    GlobeAltIcon,
    EyeIcon,
    ArrowPathIcon,
    ExclamationTriangleIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';
import { CustomerDto } from '../../types';

interface SearchFormData {
    id?: string;
    name?: string;
}

const CustomerManagement: React.FC = () => {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState<CustomerDto[]>([]);
    const [searching, setSearching] = useState<boolean>(false);

    const {
        register,
        handleSubmit,
        reset
    } = useForm<SearchFormData>();

    const onSubmit: SubmitHandler<SearchFormData> = async (data) => {
        setSearching(true);
        try {
            const id = data.id ? parseInt(data.id) : undefined;
            const customers = await customerAPI.getAllCustomers(id, data.name);
            setCustomers(customers);

            if (customers.length === 0) {
                toast.error('Keine Kunden gefunden');
            } else if (customers.length === 1) {
                toast.success(`1 Kunde gefunden`);
            } else {
                toast.success(`${customers.length} Kunden gefunden`);
            }
        } catch (error: any) {
            toast.error('Fehler bei der Suche');
        } finally {
            setSearching(false);
        }
    };

    const handleClearSearch = (): void => {
        reset();
        setCustomers([]);
    };

    const handleViewCustomerDashboard = (customerId: number): void => {
        navigate(`/dashboard/${customerId}`);
    };

    const handleCustomerClick = (customerId: number): void => {
        navigate(`/dashboard/${customerId}`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Kundenverwaltung</h1>
                        <p className="text-gray-600 mt-2">
                            Suchen Sie Kunden und klicken Sie auf einen Kunden, um dessen Dashboard anzuzeigen
                        </p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <UserCircleIcon className="h-7 w-7 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Suchformular */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Kunden ID
                            </label>
                            <input
                                type="number"
                                {...register('id')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                placeholder="123"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Name
                            </label>
                            <input
                                type="text"
                                {...register('name')}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                placeholder="Max Mustermann"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Suche zurücksetzen
                        </button>
                        <button
                            type="submit"
                            disabled={searching}
                            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 flex items-center"
                        >
                            {searching ? (
                                <>
                                    <ArrowPathIcon className="animate-spin h-5 w-5 mr-2" />
                                    Suche...
                                </>
                            ) : (
                                <>
                                    <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                                    Kunden suchen
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Ergebnisse */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Gefundene Kunden: {customers.length}
                        </h3>
                    </div>
                </div>

                <div className="divide-y divide-gray-200">
                    {customers.length === 0 ? (
                        <div className="px-6 py-12 text-center">
                            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">Keine Kunden gefunden</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Geben Sie eine Kunden-ID oder einen Namen ein und starten Sie die Suche.
                            </p>
                        </div>
                    ) : (
                        customers.map((customer) => (
                            <div
                                key={customer.id}
                                className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150 cursor-pointer group"
                                onClick={() => handleCustomerClick(customer.id)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                            <UserCircleIcon className="h-6 w-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <div className="flex items-center">
                                                <p className="font-medium text-gray-900 group-hover:text-primary-600">
                                                    {customer.name}
                                                </p>
                                                <ChevronRightIcon className="h-4 w-4 text-gray-400 ml-2 group-hover:text-primary-500" />
                                            </div>
                                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                                                <span className="flex items-center">
                                                    <EnvelopeIcon className="h-4 w-4 mr-1" />
                                                    {customer.email}
                                                </span>
                                                {customer.phone && (
                                                    <span className="flex items-center">
                                                        <PhoneIcon className="h-4 w-4 mr-1" />
                                                        {customer.phone}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="flex items-center space-x-2"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <button
                                            onClick={() => handleViewCustomerDashboard(customer.id)}
                                            className="px-3 py-1.5 bg-primary-600 text-white rounded-md hover:bg-primary-700 flex items-center text-sm"
                                            title="Dashboard anzeigen"
                                        >
                                            <EyeIcon className="h-4 w-4 mr-1.5" />
                                            Dashboard
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        ID: {customer.id}
                                    </span>
                                    {customer.role && (
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                            customer.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                                                customer.role === 'MANAGER' ? 'bg-yellow-100 text-yellow-800' : // HIER NUR MANAGER GELB
                                                    'bg-gray-100 text-gray-800'
                                        }`}>
                                            {customer.role}
                                        </span>
                                    )}
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        customer.optInEmail ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                        Email: {customer.optInEmail ? 'Ja' : 'Nein'}
                                    </span>
                                    {(customer.hasDemo || customer.hasProd) && (
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                                            <GlobeAltIcon className="h-3 w-3 mr-1" />
                                            Website
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Hinweis */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <EyeIcon className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-blue-700">
                            <strong>Hinweis:</strong> Klicken Sie auf einen Kunden oder den "Dashboard" Button,
                            um das Dashboard des ausgewählten Kunden anzuzeigen.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerManagement;