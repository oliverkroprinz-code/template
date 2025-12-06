import React, { useState } from 'react';
import { Customer, updateCustomer, deleteCustomer, deployCustomer } from '../services/customerService';

interface Props {
    customer: Customer;
    onClose: () => void;
    onUpdated?: () => void;
}

export const CustomerModal: React.FC<Props> = ({ customer, onClose, onUpdated }) => {
    const [editableCustomer, setEditableCustomer] = useState({ ...customer });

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

    const handleDeploy = async () => {
        await deployCustomer(customer.id);
        alert('Deploy gestartet');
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
                <div className="flex justify-between mt-4 flex-wrap gap-2">
                    <button onClick={handleSave} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                        Speichern
                    </button>
                    <button onClick={handleDeploy} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Deploy
                    </button>
                    <button onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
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
