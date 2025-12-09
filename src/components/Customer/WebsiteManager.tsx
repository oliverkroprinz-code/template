// src/components/Customer/WebsiteManager.tsx
import React, { useState } from 'react';
import { Website, Customer } from '../../types';
import { websiteAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
    GlobeAltIcon,
    LinkIcon,
    TrashIcon,
    PlusIcon,
    EyeIcon,
    EyeSlashIcon,
    CalendarIcon
} from '@heroicons/react/24/outline';

interface WebsiteManagerProps {
    customer: Customer;
    onUpdate: (updatedWebsite: Website) => void;
    onDelete: () => void;
}

const WebsiteManager: React.FC<WebsiteManagerProps> = ({ customer, onUpdate, onDelete }) => {
    const [addingWebsite, setAddingWebsite] = useState<boolean>(false);
    const [websiteId, setWebsiteId] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const handleAddWebsite = async (): Promise<void> => {
        if (!websiteId.trim()) {
            toast.error('Bitte geben Sie eine Website-ID ein');
            return;
        }

        setLoading(true);
        try {
            const websiteData = {
                customerId: customer.id,
                hasDemo: true,
                hasProd: false,
                demoUrl: `https://demo.multiwebsite.de/${websiteId}`,
                prodUrl: undefined
            };

            const website = await websiteAPI.createWebsite(websiteData);
            onUpdate(website);
            setAddingWebsite(false);
            setWebsiteId('');
            toast.success('Website erfolgreich hinzugefügt');
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Hinzufügen der Website');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleDemo = async (): Promise<void> => {
        if (!customer.website) return;

        setLoading(true);
        try {
            const updated = await websiteAPI.toggleDemo(customer.website.id, !customer.website.hasDemo);
            onUpdate(updated);
            toast.success(`Demo ${updated.hasDemo ? 'aktiviert' : 'deaktiviert'}`);
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Aktualisieren');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleProd = async (): Promise<void> => {
        if (!customer.website) return;

        setLoading(true);
        try {
            const updated = await websiteAPI.toggleProd(customer.website.id, !customer.website.hasProd);
            onUpdate(updated);
            toast.success(`Production ${updated.hasProd ? 'aktiviert' : 'deaktiviert'}`);
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Aktualisieren');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteWebsite = async (): Promise<void> => {
        if (!customer.website) return;

        if (!window.confirm('Möchten Sie diese Website wirklich löschen?')) return;

        setLoading(true);
        try {
            await websiteAPI.deleteWebsite(customer.website.id);
            onDelete();
            toast.success('Website erfolgreich gelöscht');
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Löschen');
        } finally {
            setLoading(false);
        }
    };

    if (!customer.website && !addingWebsite) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="text-center">
                    <GlobeAltIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-4 text-lg font-semibold text-gray-900">Keine Website vorhanden</h3>
                    <p className="mt-2 text-gray-500">
                        Fügen Sie eine Website hinzu, um sie zu verwalten.
                    </p>
                    <button
                        onClick={() => setAddingWebsite(true)}
                        className="mt-4 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                    >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Website hinzufügen
                    </button>
                </div>
            </div>
        );
    }

    if (addingWebsite) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Website hinzufügen</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Website-ID (Demo ID)
                        </label>
                        <input
                            type="text"
                            value={websiteId}
                            onChange={(e) => setWebsiteId(e.target.value)}
                            placeholder="z.B. 12345"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                        />
                        <p className="mt-1 text-sm text-gray-500">
                            Dies ist die ID Ihrer Demo-Website
                        </p>
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button
                            onClick={() => {
                                setAddingWebsite(false);
                                setWebsiteId('');
                            }}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Abbrechen
                        </button>
                        <button
                            onClick={handleAddWebsite}
                            disabled={loading}
                            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
                        >
                            {loading ? 'Hinzufügen...' : 'Hinzufügen'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const website = customer.website!;

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Website Verwaltung</h3>
                <button
                    onClick={handleDeleteWebsite}
                    disabled={loading}
                    className="text-red-600 hover:text-red-700 disabled:opacity-50"
                >
                    <TrashIcon className="h-5 w-5" />
                </button>
            </div>

            <div className="space-y-6">
                {/* Website Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                                <EyeIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <span className="font-medium">Demo Version</span>
                            </div>
                            <button
                                onClick={handleToggleDemo}
                                disabled={loading}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    website.hasDemo
                                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                                } disabled:opacity-50`}
                            >
                                {website.hasDemo ? 'Aktiv' : 'Inaktiv'}
                            </button>
                        </div>
                        {website.demoUrl && (
                            <a
                                href={website.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center text-primary-600 hover:text-primary-700"
                            >
                                <LinkIcon className="h-4 w-4 mr-1" />
                                <span className="truncate">{website.demoUrl}</span>
                            </a>
                        )}
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                                <GlobeAltIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <span className="font-medium">Production Version</span>
                            </div>
                            <button
                                onClick={handleToggleProd}
                                disabled={loading}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    website.hasProd
                                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                                } disabled:opacity-50`}
                            >
                                {website.hasProd ? 'Aktiv' : 'Inaktiv'}
                            </button>
                        </div>
                        {website.prodUrl && (
                            <a
                                href={website.prodUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center text-primary-600 hover:text-primary-700"
                            >
                                <LinkIcon className="h-4 w-4 mr-1" />
                                <span className="truncate">{website.prodUrl}</span>
                            </a>
                        )}
                    </div>
                </div>

                {/* Website Details */}
                <div className="border-t border-gray-200 pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-sm text-gray-500">Website ID</p>
                            <p className="font-mono font-medium mt-1">#{website.id}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Kunden ID</p>
                            <p className="font-mono font-medium mt-1">#{website.customer?.id}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Letztes Update</p>
                            <div className="flex items-center mt-1">
                                <CalendarIcon className="h-5 w-5 text-gray-400 mr-2" />
                                <p className="font-medium">
                                    {format(new Date(website.lastUpdate), 'dd.MM.yyyy HH:mm')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dev URL */}
                {website.devUrl && (
                    <div className="border-t border-gray-200 pt-6">
                        <p className="text-sm text-gray-500 mb-2">Development URL</p>
                        <a
                            href={website.devUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-primary-600 hover:text-primary-700 font-medium"
                        >
                            <LinkIcon className="h-5 w-5 mr-2" />
                            <span className="truncate">{website.devUrl}</span>
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WebsiteManager;