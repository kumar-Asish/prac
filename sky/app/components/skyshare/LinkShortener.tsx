// components/skyshare/LinkShortener.tsx
'use client';

import { useState } from 'react';

export default function LinkShortener() {
  const [longUrl, setLongUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState('');

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/links/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ longUrl, customSlug }),
      });
      
      const data = await response.json();
      setShortUrl(data.shortUrl);
      
      // Generate QR code
      const qrResponse = await fetch(`/api/links/qr?url=${encodeURIComponent(data.shortUrl)}`);
      const qrBlob = await qrResponse.blob();
      setQrCode(URL.createObjectURL(qrBlob));
      
    } catch (error) {
      console.error('Error shortening URL:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <form onSubmit={handleShorten} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Long URL
            </label>
            <input
              type="url"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              placeholder="https://example.com/very/long/url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Slug (Optional)
            </label>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">skyshare.xyz/</span>
              <input
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="custom-name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Shortening...' : 'Shorten URL'}
            </button>
            <button
              type="button"
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Advanced Options
            </button>
          </div>
        </form>
        
        {shortUrl && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Shortened URL</h3>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={shortUrl}
                readOnly
                className="flex-1 px-3 py-2 bg-white border rounded-lg"
              />
              <button
                onClick={() => navigator.clipboard.writeText(shortUrl)}
                className="px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Copy
              </button>
            </div>
            
            {qrCode && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">QR Code</h3>
                <img src={qrCode} alt="QR Code" className="w-32 h-32" />
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Quick Tips</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use custom slugs for branded links</li>
          <li>• Track clicks and engagement metrics</li>
          <li>• Set expiration dates for temporary links</li>
          <li>• Enable password protection for sensitive content</li>
          <li>• Generate QR codes for offline sharing</li>
        </ul>
      </div>
    </div>
  );
}