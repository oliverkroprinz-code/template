import React, { useState } from 'react';
import { CustomerSearch } from './CustomerSearch';
import { CustomerList } from './CustomerList';
import { Customer, getAllCustomers } from '../services/customerService';

export const App: React.FC = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);

    const handleSearch = (id?: number, name?: string) => {
        getAllCustomers(id, name).then(data => setCustomers(data));
    };

    return (
        <div className="max-w-4xl mx-auto mt-10">
            <CustomerSearch onSearch={handleSearch} />
            <CustomerList customers={customers} onUpdated={() => handleSearch()} />
        </div>
    );
};
