// src/pages/HomePage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
    RocketLaunchIcon,
    ShieldCheckIcon,
    CpuChipIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-primary-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Professionelle
                            <span className="text-primary-600"> Website-Verwaltung</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Modern, sicher und effizient – Verwalten Sie Ihre Websites wie ein Profi.
                            Unser System bietet alles, was Sie für erfolgreiche Online-Präsenzen benötigen.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
                            >
                                Jetzt starten
                                <ArrowRightIcon className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                to="/features"
                                className="inline-flex items-center justify-center px-8 py-3 border border-primary-600 text-primary-600 font-medium rounded-lg hover:bg-primary-50 transition-colors"
                            >
                                Mehr erfahren
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Warum MultiWebsite?</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Alle Tools, die Sie für erfolgreiche Websites benötigen – in einer Plattform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                        <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                            <RocketLaunchIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Schnelles Deployment</h3>
                        <p className="text-gray-600">
                            Deployen Sie Ihre Websites mit einem Klick in DEV, DEMO und PROD Umgebungen.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                        <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <ShieldCheckIcon className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Enterprise Sicherheit</h3>
                        <p className="text-gray-600">
                            Höchste Sicherheitsstandards mit SSL-Verschlüsselung und regelmäßigen Backups.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                        <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                            <CpuChipIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Moderne Technologie</h3>
                        <p className="text-gray-600">
                            Basierend auf React, Spring Boot und modernsten Entwicklungspraktiken.
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Bereit für die nächste Stufe?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                        Erstellen Sie noch heute Ihren Account und verwalten Sie Ihre Websites professionell.
                    </p>
                    <Link
                        to="/register"
                        className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Kostenlos starten
                        <ArrowRightIcon className="ml-2 h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;