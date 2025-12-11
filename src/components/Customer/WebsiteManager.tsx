// src/components/Customer/WebsiteManager.tsx - Aktualisiert
import React, { useState } from 'react';
import { Website, Customer, CreateWebsiteDto } from '../../types';
import { customerAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import {
    GlobeAltIcon,
    LinkIcon,
    TrashIcon,
    PlusIcon,
    EyeIcon,
    CalendarIcon,
    ArrowPathIcon
} from '@heroicons/react/24/outline';

interface WebsiteManagerProps {
    customer: Customer;
    onUpdate: (updatedWebsite: Website) => void;
    onDelete: () => void;
}

const WebsiteManager: React.FC<WebsiteManagerProps> = ({ customer, onUpdate, onDelete }) => {
    const [addingWebsite, setAddingWebsite] = useState<boolean>(false);
    const [websiteName, setWebsiteName] = useState<string>('');
    const [hasDemo, setHasDemo] = useState<boolean>(true);
    const [hasProd, setHasProd] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [deploySystem, setDeploySystem] = useState<string>('DEV');

    const handleAddWebsite = async (): Promise<void> => {
        if (!websiteName.trim()) {
            toast.error('Bitte geben Sie einen Website-Namen ein');
            return;
        }

        setLoading(true);
        try {
            const createDto: CreateWebsiteDto = {
                name: websiteName,
                hasDemo,
                hasProd
            };

            const website = await customerAPI.createWebsite(customer.id, createDto);

            // Website automatisch an Kunden anhängen
            const attachedWebsite = await customerAPI.attachWebsite(customer.id, website.id);

            onUpdate(attachedWebsite);
            setAddingWebsite(false);
            setWebsiteName('');
            setHasDemo(true);
            setHasProd(false);
            toast.success('Website erfolgreich erstellt und angehängt');
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Erstellen der Website');
        } finally {
            setLoading(false);
        }
    };

    const handleDeploy = async (): Promise<void> => {
        if (!customer.website) return;

        setLoading(true);
        try {
            await customerAPI.deployWebsite(customer.id, deploySystem);
            toast.success(`Website erfolgreich in ${deploySystem} deployed`);
        } catch (error: any) {
            toast.error(error.message || 'Fehler beim Deploy');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteWebsite = async (): Promise<void> => {
        if (!customer.website) return;

        if (!window.confirm('Möchten Sie diese Website wirklich löschen?')) return;

        setLoading(true);
        try {
            await customerAPI.deleteCustomerWebsite(customer.id);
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
                        Erstellen Sie eine neue Website, um sie zu verwalten.
                    </p>
                    <button
                        onClick={() => setAddingWebsite(true)}
                        className="mt-4 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                    >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Neue Website erstellen
                    </button>
                </div>
            </div>
        );
    }

    if (addingWebsite) {
        return (
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Neue Website erstellen</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Website Name
                        </label>
                        <input
                            type="text"
                            value={websiteName}
                            onChange={(e) => setWebsiteName(e.target.value)}
                            placeholder="z.B. meine-website"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                            Umgebungen aktivieren
                        </label>
                        <div className="flex space-x-4">
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    checked={hasDemo}
                                    onChange={(e) => setHasDemo(e.target.checked)}
                                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-900">Demo</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    checked={hasProd}
                                    onChange={(e) => setHasProd(e.target.checked)}
                                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-900">Production</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                        <button
                            onClick={() => {
                                setAddingWebsite(false);
                                setWebsiteName('');
                                setHasDemo(true);
                                setHasProd(false);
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
                            {loading ? 'Erstelle...' : 'Erstellen'}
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
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                                website.hasDemo
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                            }`}>
                                {website.hasDemo ? 'Aktiv' : 'Inaktiv'}
                            </div>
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
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                                website.hasProd
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                            }`}>
                                {website.hasProd ? 'Aktiv' : 'Inaktiv'}
                            </div>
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

                {/* Deploy Section */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                            <ArrowPathIcon className="h-5 w-5 text-gray-400 mr-2" />
                            <span className="font-medium">Deployment</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <select
                            value={deploySystem}
                            onChange={(e) => setDeploySystem(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                        >
                            <option value="DEV">DEV</option>
                            <option value="DEMO">DEMO</option>
                            <option value="PROD">PROD</option>
                        </select>
                        <button
                            onClick={handleDeploy}
                            disabled={loading}
                            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
                        >
                            {loading ? 'Deployt...' : 'Deploy'}
                        </button>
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

                {/* URLs */}
                <div className="space-y-3">
                    {website.devUrl && (
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Development URL</p>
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

                    <div>
                        <p className="text-sm text-gray-500 mb-1">Website Vorschau</p>
                        <button
                            onClick={async () => {
                                try {
                                    const html = await customerAPI.getCustomerWebsite(customer.id, 'demo');
                                    // Öffne in neuem Tab oder zeige HTML an
                                    const newWindow = window.open();
                                    newWindow?.document.write(html);
                                } catch (error) {
                                    toast.error('Website konnte nicht geladen werden');
                                }
                            }}
                            className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                        >
                            <EyeIcon className="h-4 w-4 mr-2" />
                            Vorschau anzeigen
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebsiteManager;