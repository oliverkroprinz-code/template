// src/components/Customer/CustomerInfo.tsx - KOMPLETT KORRIGIERT
import React, { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Customer, CustomerUpdateDto, AdminCustomerUpdateDto } from '../../types';
import { customerAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
    UserCircleIcon,
    EnvelopeIcon,
    PhoneIcon,
    CheckCircleIcon,
    ClockIcon,
    ShieldCheckIcon
} from '@heroicons/react/24/outline';

interface CustomerInfoProps {
    customer: Customer;
    onUpdate: (updatedCustomer: Customer) => void;
    isAdminView?: boolean;
}

interface EditFormData {
    name: string;
    email: string;
    phone?: string;
    optInEmail: boolean;
    role?: string; // 'USER', 'ADMIN', 'MANAGER'
}

const CustomerInfo: React.FC<CustomerInfoProps> = ({
                                                       customer,
                                                       onUpdate,
                                                       isAdminView = false
                                                   }) => {
    const { user: currentUser } = useAuth();
    const [editing, setEditing] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [loggedInCustomer, setLoggedInCustomer] = useState<Customer | null>(null);

    // Lade den vollständigen Customer für den aktuell eingeloggten User
    useEffect(() => {
        const loadCurrentUserData = async () => {
            if (currentUser?.id) {
                try {
                    const customerData = await customerAPI.getCustomerById(currentUser.id);
                    setLoggedInCustomer(customerData);
                } catch (error) {
                    console.error('Fehler beim Laden der aktuellen User-Daten:', error);
                }
            }
        };

        if (currentUser) {
            loadCurrentUserData();
        }
    }, [currentUser]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<EditFormData>({
        defaultValues: {
            name: customer.name,
            email: customer.email,
            phone: customer.phone || '',
            optInEmail: customer.optInEmail,
            role: customer.role || 'USER'
        }
    });

    const onSubmit: SubmitHandler<EditFormData> = async (data) => {
        setLoading(true);
        try {
            let updated: Customer;

            // Bereite optInEmailDateTime vor
            const optInEmailDateTime = customer.optInEmailDateTime || new Date().toISOString();

            // Prüfe ob der eingeloggte User Admin ist
            const isAdmin = loggedInCustomer?.role === 'ADMIN';

            // Wenn Admin seinen eigenen Account bearbeitet ODER Admin-Modus aktiv ist
            if ((isAdmin && customer.id === currentUser?.id) || (isAdminView && isAdmin)) {
                // Admin Update (für eigenen Account oder andere Kunden)
                const updateDto: AdminCustomerUpdateDto = {
                    name: data.name,
                    email: data.email,
                    phone: data.phone || null,
                    optInEmail: data.optInEmail,
                    optInEmailDateTime: optInEmailDateTime,
                    role: data.role || 'USER'
                };

                console.log('Admin Update DTO:', updateDto);
                updated = await customerAPI.updateCustomerAsAdmin(customer.id, updateDto);
            } else {
                // Normales Kunden-Update (nur für eigene Daten)
                const updateDto: CustomerUpdateDto = {
                    name: data.name,
                    email: data.email,
                    phone: data.phone || null,
                    optInEmail: data.optInEmail,
                    optInEmailDateTime: optInEmailDateTime
                };

                console.log('Customer Update DTO:', updateDto);
                updated = await customerAPI.updateCustomer(customer.id, updateDto);
            }

            onUpdate(updated);
            toast.success('Kundendaten erfolgreich aktualisiert');
            setEditing(false);
        } catch (error: any) {
            console.error('Update error:', error);
            toast.error(error.response?.data?.message || 'Fehler beim Aktualisieren');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (): void => {
        reset({
            name: customer.name,
            email: customer.email,
            phone: customer.phone || '',
            optInEmail: customer.optInEmail,
            role: customer.role || 'USER'
        });
        setEditing(false);
    };

    const formatRoleDisplay = (role: string): string => {
        const roleMap: Record<string, string> = {
            'USER': 'Benutzer',
            'ADMIN': 'Administrator',
            'MANAGER': 'Manager'
        };
        return roleMap[role] || role;
    };

    // Prüfe ob der aktuelle User Admin ist
    const isCurrentUserAdmin = loggedInCustomer?.role === 'ADMIN';

    // Prüfe ob der aktuelle User seinen eigenen Account bearbeitet
    const isEditingOwnAccount = currentUser?.id === customer.id;

    // Prüfe ob Rollenauswahl angezeigt werden soll:
    // 1. Admin bearbeitet seinen eigenen Account ODER
    // 2. Admin ist im Admin-View (bearbeitet andere Kunden)
    const shouldShowRoleSelect = isCurrentUserAdmin &&
        (isEditingOwnAccount || isAdminView);

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Kundeninformationen</h3>
                {!editing && (
                    <button
                        onClick={() => setEditing(true)}
                        className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 font-medium"
                    >
                        Bearbeiten
                    </button>
                )}
            </div>

            {editing ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name *
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <UserCircleIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                {...register('name', {
                                    required: 'Name ist erforderlich',
                                    minLength: {
                                        value: 2,
                                        message: 'Name muss mindestens 2 Zeichen haben'
                                    }
                                })}
                                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                            />
                        </div>
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="email"
                                {...register('email', {
                                    required: 'Email ist erforderlich',
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: 'Ungültige Email Adresse'
                                    }
                                })}
                                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                            />
                        </div>
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Telefonnummer
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <PhoneIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="tel"
                                {...register('phone')}
                                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                                placeholder="+49 123 456789"
                            />
                        </div>
                    </div>

                    {/* Email-Benachrichtigungen - NUR wenn nicht im Admin-View oder eigener Account */}
                    {(!isAdminView || isEditingOwnAccount) && (
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                {...register('optInEmail')}
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-900">
                                Email-Benachrichtigungen erhalten
                            </label>
                        </div>
                    )}

                    {/* Rollenauswahl für Admins (eigenen Account oder andere Kunden) */}
                    {shouldShowRoleSelect && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Rolle
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <ShieldCheckIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    {...register('role')}
                                    defaultValue={customer.role || 'USER'}
                                    className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 bg-white"
                                >
                                    <option value="USER">Benutzer</option>
                                    <option value="ADMIN">Administrator</option>
                                    <option value="MANAGER">Manager</option>
                                </select>
                            </div>
                            <p className="mt-1 text-sm text-gray-500">
                                Aktuelle Rolle: {formatRoleDisplay(customer.role || 'USER')}
                            </p>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                            disabled={loading}
                        >
                            Abbrechen
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Speichern...' : 'Speichern'}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="space-y-4">
                    {/* Info über eingeloggten User (nur im Admin-Modus) */}
                    {isAdminView && loggedInCustomer && (
                        <div className="bg-blue-50 p-3 rounded-lg mb-4">
                            <p className="text-sm text-blue-700">
                                <strong>Angemeldet als:</strong> {loggedInCustomer.name}
                                {loggedInCustomer.role && ` (${formatRoleDisplay(loggedInCustomer.role)})`}
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-500">Name</p>
                            <div className="flex items-center mt-1">
                                <UserCircleIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <p className="font-medium">{customer.name}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <div className="flex items-center mt-1">
                                <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <p className="font-medium">{customer.email}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Telefon</p>
                            <div className="flex items-center mt-1">
                                <PhoneIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <p className="font-medium">{customer.phone || 'Nicht angegeben'}</p>
                            </div>
                        </div>
                        {/* Email Benachrichtigungen nur für eigenen Account anzeigen */}
                        {(!isAdminView || isEditingOwnAccount) && (
                            <div>
                                <p className="text-sm text-gray-500">Email Benachrichtigungen</p>
                                <div className="flex items-center mt-1">
                                    <CheckCircleIcon className={`h-5 w-5 mr-2 ${customer.optInEmail ? 'text-green-500' : 'text-gray-400'}`} />
                                    <p className="font-medium">{customer.optInEmail ? 'Aktiviert' : 'Deaktiviert'}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {customer.optInEmailDateTime && (!isAdminView || isEditingOwnAccount) && (
                        <div className="pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-500">Opt-in Datum</p>
                            <div className="flex items-center mt-1">
                                <ClockIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <p className="font-medium">
                                    {format(new Date(customer.optInEmailDateTime), 'dd.MM.yyyy HH:mm')}
                                </p>
                            </div>
                        </div>
                    )}

                    {customer.role && (
                        <div className="pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-500">Rolle</p>
                            <div className="flex items-center mt-1">
                                <ShieldCheckIcon className={`h-5 w-5 mr-2 ${
                                    customer.role === 'ADMIN' ? 'text-purple-500' :
                                        customer.role === 'MANAGER' ? 'text-yellow-500' :
                                            'text-gray-400'
                                }`} />
                                <p className="font-medium">{formatRoleDisplay(customer.role)}</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CustomerInfo;