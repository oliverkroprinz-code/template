import React, { useState } from 'react';
import { Customer } from '../services/customerService';
import { CustomerModal } from './CustomerModal';
import { CreateCustomerModal } from './CreateCustomerModal';

interface Props {
    customers: Customer[];
    onUpdated?: () => void;
}

export const CustomerList: React.FC<Props> = ({ customers, onUpdated }) => {
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showCreate, setShowCreate] = useState(false);

    return (
        <div className="p-4">
            <button
                onClick={() => setShowCreate(true)}
                className="mb-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
                Neuer Kunde
            </button>

            <ul className="space-y-2">
                {customers.map(c => (
                    <li
                        key={c.id}
                        className="p-2 border rounded hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedCustomer(c)}
                    >
                        {c.id} - {c.name}
                    </li>
                ))}
            </ul>

            {selectedCustomer && (
                <CustomerModal
                    customer={selectedCustomer}
                    onClose={() => setSelectedCustomer(null)}
                    onUpdated={onUpdated}
                />
            )}

            {showCreate && (
                <CreateCustomerModal
                    onClose={() => setShowCreate(false)}
                    onCreated={onUpdated}
                />
            )}
        </div>
    );
};
