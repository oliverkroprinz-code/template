import React, { useState } from 'react';
import { CustomerModal } from './CustomerModal';
import { Customer } from '../services/customerService';

interface Props {
    customers: Customer[];
    onUpdated?: () => void;
}

export const CustomerList: React.FC<Props> = ({ customers, onUpdated }) => {
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

    return (
        <div className="p-4">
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
        </div>
    );
};
