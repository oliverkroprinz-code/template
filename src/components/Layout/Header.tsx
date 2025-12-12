// src/components/Layout/Header.tsx - Korrigiert und vereinfacht
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import {
    UserCircleIcon,
    ArrowRightOnRectangleIcon,
    HomeIcon,
    UsersIcon
} from '@heroicons/react/24/outline';
import { customerAPI } from '../../services/api';
import { Customer } from '../../types';

const Header: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [customer, setCustomer] = useState<Customer | null>(null);

    useEffect(() => {
        // Lade Customer-Daten nur wenn user eingeloggt ist
        const loadCustomerData = async () => {
            if (user?.id) {
                try {
                    const customerData = await customerAPI.getCustomerById(user.id);
                    setCustomer(customerData);
                } catch (error) {
                    console.error('Fehler beim Laden der Customer-Daten:', error);
                }
            }
        };

        if (user) {
            loadCustomerData();
        }
    }, [user]);

    const handleLogout = (): void => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">MW</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">MultiWebsite</span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className="text-gray-700 hover:text-primary-600 transition-colors duration-200"
                        >
                            Home
                        </Link>
                        <Link
                            to="/features"
                            className="text-gray-700 hover:text-primary-600 transition-colors duration-200"
                        >
                            Features
                        </Link>
                        <Link
                            to="/pricing"
                            className="text-gray-700 hover:text-primary-600 transition-colors duration-200"
                        >
                            Pricing
                        </Link>
                        <Link
                            to="/contact"
                            className="text-gray-700 hover:text-primary-600 transition-colors duration-200"
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Auth Buttons / User Menu */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <Menu as="div" className="relative">
                                <Menu.Button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
                                    <UserCircleIcon className="h-8 w-8" />
                                    <span className="hidden md:inline font-medium">
                                        {customer?.name || user.name}
                                    </span>
                                </Menu.Button>
                                <Transition
                                    as={Fragment}
                                    enter="transition ease-out duration-100"
                                    enterFrom="transform opacity-0 scale-95"
                                    enterTo="transform opacity-100 scale-100"
                                    leave="transition ease-in duration-75"
                                    leaveFrom="transform opacity-100 scale-100"
                                    leaveTo="transform opacity-0 scale-95"
                                >
                                    <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                        <div className="py-1">
                                            <Menu.Item>
                                                {({ active }) => (
                                                    <Link
                                                        to="/dashboard"
                                                        className={`${
                                                            active ? 'bg-gray-100' : ''
                                                        } flex items-center px-4 py-2 text-sm text-gray-700`}
                                                    >
                                                        <HomeIcon className="mr-3 h-5 w-5" />
                                                        Dashboard
                                                    </Link>
                                                )}
                                            </Menu.Item>
                                            {/* Admin Menu Item - Nur für Admins sichtbar */}
                                            {customer?.role === 'ADMIN' && (
                                                <Menu.Item>
                                                    {({ active }) => (
                                                        <Link
                                                            to="/admin/customers"
                                                            className={`${
                                                                active ? 'bg-gray-100' : ''
                                                            } flex items-center px-4 py-2 text-sm text-gray-700`}
                                                        >
                                                            <UsersIcon className="mr-3 h-5 w-5" />
                                                            Kundenverwaltung
                                                        </Link>
                                                    )}
                                                </Menu.Item>
                                            )}
                                            <Menu.Item>
                                                {({ active }) => (
                                                    <button
                                                        onClick={handleLogout}
                                                        className={`${
                                                            active ? 'bg-gray-100' : ''
                                                        } flex w-full items-center px-4 py-2 text-sm text-gray-700`}
                                                    >
                                                        <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5" />
                                                        Sign out
                                                    </button>
                                                )}
                                            </Menu.Item>
                                        </div>
                                    </Menu.Items>
                                </Transition>
                            </Menu>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/login"
                                    className="text-gray-700 hover:text-primary-600 font-medium"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium shadow-sm"
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;