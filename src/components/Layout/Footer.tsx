// src/components/Layout/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
    BuildingOfficeIcon,
    EnvelopeIcon,
    PhoneIcon,
    GlobeAltIcon
} from '@heroicons/react/24/outline';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center">
                                <span className="text-primary-600 font-bold text-lg">MW</span>
                            </div>
                            <span className="text-xl font-bold">MultiWebsite</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Professionelle Website-Verwaltung für Unternehmen. Modern, sicher und zuverlässig.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/features" className="text-gray-400 hover:text-white transition-colors">
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link to="/pricing" className="text-gray-400 hover:text-white transition-colors">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/imprint" className="text-gray-400 hover:text-white transition-colors">
                                    Impressum
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                                    Datenschutz
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                                    AGB
                                </Link>
                            </li>
                            <li>
                                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                                    Cookie Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center space-x-2 text-gray-400">
                                <BuildingOfficeIcon className="h-5 w-5" />
                                <span>Musterstraße 123, 12345 Berlin</span>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <PhoneIcon className="h-5 w-5" />
                                <span>+49 30 12345678</span>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <EnvelopeIcon className="h-5 w-5" />
                                <span>info@multiwebsite.de</span>
                            </li>
                            <li className="flex items-center space-x-2 text-gray-400">
                                <GlobeAltIcon className="h-5 w-5" />
                                <span>www.multiwebsite.de</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} MultiWebsite GmbH. All rights reserved.</p>
                    <p className="mt-2">USt-IdNr.: DE123456789 | Handelsregister: HRB 123456</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;