// app/auctions/page.tsx
'use client';

import { useState } from 'react';
import AuctionCard from '@/src/components/AuctionCard';
import { getAllAuctions, getActiveAuctions } from '@/src/utils/auctionData';

export default function AuctionsPage() {
  const [filter, setFilter] = useState<'all' | 'active'>('active');

  // Get auctions based on filter
  const auctions = filter === 'all' ? getAllAuctions() : getActiveAuctions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Title */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                🔨 Available Auctions
              </h1>
              <p className="text-gray-600 mt-1">
                Pakistan Airports Authority - Lost & Found Items
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'active'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Active ({getActiveAuctions().length})
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All ({getAllAuctions().length})
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Bar */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Showing:</span>
              <span className="font-semibold text-gray-800">
                {auctions.length} {filter === 'active' ? 'Active' : 'Total'}{' '}
                Auction{auctions.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="text-sm text-gray-500">
              💡 Click on any card to view details and place a bid
            </div>
          </div>
        </div>

        {/* Auction Grid - Responsive Layout */}
        {auctions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctions.map((auction) => (
              <AuctionCard key={auction.id} auction={auction} />
            ))}
          </div>
        ) : (
          // Empty State
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No Auctions Found
            </h3>
            <p className="text-gray-600">
              There are no {filter === 'active' ? 'active' : ''} auctions at the
              moment.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 border-t border-gray-300 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-3">
            <p className="text-gray-700 font-semibold text-lg">
              Pakistan Airports Authority
            </p>
            <p className="text-gray-600 text-sm">
              Civil Aviation Authority Complex, Jinnah International Airport
            </p>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Pakistan Airports Authority. All rights
            reserved.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Lost & Found Auction Management System
          </p>
        </div>
      </footer>
    </div>
  );
}
