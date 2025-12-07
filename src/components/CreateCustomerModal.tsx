import React, { useState } from 'react';
import { createCustomer } from '../services/customerService';

interface Props {
    onClose: () => void;
    onCreated?: () => void;
}

export const CreateCustomerModal: React.FC<Props> = ({ onClose, onCreated }) => {
    const [name, setName] = useState('');
    const [hasDemo, setHasDemo] = useState(false);
    const [hasProd, setHasProd] = useState(false);

    const handleCreate = async () => {
        await createCustomer({ name, hasDemo, hasProd });
        onCreated?.();
        onClose();
    };

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded shadow-lg w-96">
                <h2 className="text-xl font-bold mb-4">Neuer Kunde</h2>
                <label className="block mb-2">
                    Name:
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="border rounded p-1 w-full"
                    />
                </label>
                <label className="block mb-2">
                    Demo:
                    <input type="checkbox" checked={hasDemo} onChange={e => setHasDemo(e.target.checked)} />
                </label>
                <label className="block mb-2">
                    Prod:
                    <input type="checkbox" checked={hasProd} onChange={e => setHasProd(e.target.checked)} />
                </label>
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={handleCreate} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                        Erstellen
                    </button>
                    <button onClick={onClose} className="px-4 py-2 rounded border">
                        Abbrechen
                    </button>
                </div>
            </div>
        </div>
    );
};
