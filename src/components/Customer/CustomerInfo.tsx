// src/components/Customer/CustomerInfo.tsx - Aktualisiert
import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Customer, CustomerUpdateDto } from '../../types';
import { customerAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
    UserCircleIcon,
    EnvelopeIcon,
    PhoneIcon,
    CheckCircleIcon,
    ClockIcon
} from '@heroicons/react/24/outline';

interface CustomerInfoProps {
    customer: Customer;
    onUpdate: (updatedCustomer: Customer) => void;
}

interface EditFormData {
    name: string;
    email: string;
    phone?: string;
    optInEmail: boolean;
}

const CustomerInfo: React.FC<CustomerInfoProps> = ({ customer, onUpdate }) => {
    const [editing, setEditing] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<EditFormData>({
        defaultValues: {
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
            optInEmail: customer.optInEmail
        }
    });

    const onSubmit: SubmitHandler<EditFormData> = async (data) => {
        setLoading(true);
        try {
            const updateDto: CustomerUpdateDto = {
                name: data.name,
                email: data.email,
                phone: data.phone,
                optInEmail: data.optInEmail,
                optInEmailDateTime: customer.optInEmailDateTime || new Date().toISOString(),
                websiteDto: customer.website ? {
                    customerId: customer.id,
                    hasDemo: customer.website.hasDemo,
                    hasProd: customer.website.hasProd,
                    lastUpdate: customer.website.lastUpdate
                } : undefined
            };

            const updated = await customerAPI.updateCustomer(customer.id, updateDto);
            onUpdate(updated);
            toast.success('Kundendaten erfolgreich aktualisiert');
            setEditing(false);
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Aktualisieren');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (): void => {
        reset();
        setEditing(false);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Kundeninformationen</h3>
                {!editing && (
                    <button
                        onClick={() => setEditing(true)}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                    >
                        Bearbeiten
                    </button>
                )}
            </div>

            {editing ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <UserCircleIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                {...register('name', { required: 'Name ist erforderlich' })}
                                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                            />
                        </div>
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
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
                                        message: 'Ungültige Email Addresse'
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
                            />
                        </div>
                    </div>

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

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Abbrechen
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
                        >
                            {loading ? 'Speichern...' : 'Speichern'}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="space-y-4">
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
                        <div>
                            <p className="text-sm text-gray-500">Email Benachrichtigungen</p>
                            <div className="flex items-center mt-1">
                                <CheckCircleIcon className={`h-5 w-5 mr-2 ${customer.optInEmail ? 'text-green-500' : 'text-gray-400'}`} />
                                <p className="font-medium">{customer.optInEmail ? 'Aktiviert' : 'Deaktiviert'}</p>
                            </div>
                        </div>
                    </div>

                    {customer.optInEmailDateTime && (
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
                            <p className="font-medium mt-1 capitalize">{customer.role.toLowerCase()}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CustomerInfo;