// app/page.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo/Icon */}
        <div className="mb-8">
          <div className="text-6xl mb-4">🏛️</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Pakistan Airports Authority
          </h1>
          <p className="text-xl text-gray-600">
            Lost & Found Auction Management System
          </p>
        </div>

        {/* Main CTA Card */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <div className="text-5xl mb-6">🔨</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            E-Auction System
          </h2>
          <p className="text-gray-600 mb-6">
            Browse available auction items, view detailed information, and place
            bids on unclaimed lost & found items from airports across Pakistan.
          </p>

          <button
            onClick={() => router.push('/auctions')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            View Available Auctions →
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-2">📦</div>
            <h3 className="font-semibold text-gray-800 mb-1">Browse Items</h3>
            <p className="text-sm text-gray-600">
              View all available auction items
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-2">💰</div>
            <h3 className="font-semibold text-gray-800 mb-1">Place Bids</h3>
            <p className="text-sm text-gray-600">
              Bid on items you are interested in
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-3xl mb-2">✅</div>
            <h3 className="font-semibold text-gray-800 mb-1">Win Auctions</h3>
            <p className="text-sm text-gray-600">
              Get quality items at great prices
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-gray-600 text-sm">
          <p className="font-semibold">Pakistan Airports Authority</p>
          <p className="text-xs mt-1">
            Civil Aviation Authority Complex, Jinnah International Airport
          </p>
          <p className="text-xs mt-2 text-gray-500">
            © {new Date().getFullYear()} Pakistan Airports Authority. All rights
            reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
