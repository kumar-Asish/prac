// app/skyshare/page.tsx
'use client';

import { useState } from 'react';
import LinkShortener from '../components/skyshare/LinkShortener';


export default function SkySharePage() {
  const [activeTab, setActiveTab] = useState<'shorten' | 'manage' | 'analytics'>('shorten');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">SkyShare Management</h1>
        <p className="text-gray-600">Shorten, manage, and track your links</p>
      </div>

      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('shorten')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'shorten'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Shorten Link
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'manage'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Manage Links
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'analytics'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Analytics
          </button>
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'shorten' && <LinkShortener />}
      </div>
    </div>
  );
}