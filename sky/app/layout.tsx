// app/layout.tsx
'use client';

import { useState } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from './components/common/ToastContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';


const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <ToastProvider>
                    <div className="flex h-screen bg-gray-100">
                        <Sidebar />
                        <div className="flex-1 flex flex-col overflow-hidden">
                            <Header />
                            <main className="flex-1 overflow-auto">
                                <div className="p-6">
                                    {children}
                                </div>
                            </main>
                        </div>
                    </div>
                </ToastProvider>
            </body>
        </html>
    );
}