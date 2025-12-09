import React, { useState } from 'react';
import {
    Customer,
    updateCustomer,
    deleteCustomer,
    getCustomerById,
    deployDev,
    deployDemo,
    deployProd
} from '../services/customerService';

interface Props {
    customer: Customer;
    onClose: () => void;
    onUpdated?: () => void;
}

export const CustomerModal: React.FC<Props> = ({ customer, onClose, onUpdated }) => {
    const [editableCustomer, setEditableCustomer] = useState({ ...customer });
    const [urls, setUrls] = useState<{ dev?: string; demo?: string; prod?: string }>({});

    React.useEffect(() => {
        getCustomerById(customer.id).then(c => {
            setUrls({
                dev: c.devUrl,
                demo: c.demoUrl,
                prod: c.prodUrl
            });
        });
    }, [customer.id]);

    const handleSave = async () => {
        await updateCustomer(customer.id, editableCustomer);
        onUpdated?.();
        onClose();
    };

    const handleDelete = async () => {
        await deleteCustomer(customer.id);
        onUpdated?.();
        onClose();
    };

    const handleDeployDev = async () => {
        await deployDev(customer.id);
        alert("Deploy DEV gestartet");
    };

    const handleDeployDemo = async () => {
        await deployDemo(customer.id);
        alert("Deploy DEMO gestartet");
    };

    const handleDeployProd = async () => {
        await deployProd(customer.id);
        alert("Deploy PROD gestartet");
    };

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
                <h2 className="text-xl font-bold mb-4">Kunde {customer.id}</h2>

                <label className="block mb-2">
                    Name:
                    <input
                        type="text"
                        value={editableCustomer.name}
                        onChange={e => setEditableCustomer({ ...editableCustomer, name: e.target.value })}
                        className="border rounded p-1 w-full"
                    />
                </label>

                <label className="block mb-2">
                    E-Mail:
                    <input
                        type="email"
                        value={editableCustomer.email}
                        onChange={e => setEditableCustomer({ ...editableCustomer, email: e.target.value })}
                        className="border rounded p-1 w-full"
                    />
                </label>

                <label className="block mb-2">
                    Telefon:
                    <input
                        type="text"
                        value={editableCustomer.phone || ''}
                        onChange={e => setEditableCustomer({ ...editableCustomer, phone: e.target.value })}
                        className="border rounded p-1 w-full"
                    />
                </label>

                <label className="block mb-2">
                    Einwilligung E-Mail:
                    <input
                        type="checkbox"
                        checked={editableCustomer.optInEmail}
                        onChange={e =>
                            setEditableCustomer({
                                ...editableCustomer,
                                optInEmail: e.target.checked,
                                optInEmailDateTime: e.target.checked
                                    ? new Date().toISOString()
                                    : undefined
                            })
                        }
                    />
                </label>

                {editableCustomer.optInEmailDateTime && (
                    <div className="text-sm text-gray-600 mb-2">
                        Einwilligung gegeben am: {new Date(editableCustomer.optInEmailDateTime).toLocaleString()}
                    </div>
                )}

                <label className="block mb-2">
                    Demo:
                    <input
                        type="checkbox"
                        checked={editableCustomer.hasDemo}
                        onChange={e => setEditableCustomer({ ...editableCustomer, hasDemo: e.target.checked })}
                    />
                </label>

                <label className="block mb-2">
                    Prod:
                    <input
                        type="checkbox"
                        checked={editableCustomer.hasProd}
                        onChange={e => setEditableCustomer({ ...editableCustomer, hasProd: e.target.checked })}
                    />
                </label>

                <div className="mb-4">
                    {urls.dev && (
                        <div>
                            Dev URL:{' '}
                            <a href={urls.dev} target="_blank" className="text-blue-600">
                                {urls.dev}
                            </a>
                        </div>
                    )}
                    {urls.demo && (
                        <div>
                            Demo URL:{' '}
                            <a href={urls.demo} target="_blank" className="text-blue-600">
                                {urls.demo}
                            </a>
                        </div>
                    )}
                    {urls.prod && (
                        <div>
                            Prod URL:{' '}
                            <a href={urls.prod} target="_blank" className="text-blue-600">
                                {urls.prod}
                            </a>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 mb-4">
                    <button onClick={handleDeployDev} className="bg-blue-600 text-white px-4 py-2 rounded">
                        Deploy DEV
                    </button>

                    <button onClick={handleDeployDemo} className="bg-purple-600 text-white px-4 py-2 rounded">
                        Deploy DEMO
                    </button>

                    <button onClick={handleDeployProd} className="bg-red-600 text-white px-4 py-2 rounded">
                        Deploy PROD
                    </button>
                </div>

                <div className="flex justify-between mt-4 flex-wrap gap-2">
                    <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded">
                        Speichern
                    </button>

                    <button onClick={handleDelete} className="bg-orange-600 text-white px-4 py-2 rounded">
                        Löschen
                    </button>

                    <button onClick={onClose} className="px-4 py-2 rounded border">
                        Schließen
                    </button>
                </div>
            </div>
        </div>
    );
};
