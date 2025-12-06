import React, { useState } from 'react';

interface Props {
    onSearch: (id?: number, name?: string) => void;
}

export const CustomerSearch: React.FC<Props> = ({ onSearch }) => {
    const [id, setId] = useState('');
    const [name, setName] = useState('');

    return (
        <div className="flex gap-2 p-4 bg-gray-100 rounded shadow">
            <input
                type="number"
                placeholder="ID"
                value={id}
                onChange={e => setId(e.target.value)}
                className="border rounded p-2 w-24"
            />
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="border rounded p-2 flex-1"
            />
            <button
                onClick={() => onSearch(id ? Number(id) : undefined, name || undefined)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                Suchen
            </button>
        </div>
    );
};
