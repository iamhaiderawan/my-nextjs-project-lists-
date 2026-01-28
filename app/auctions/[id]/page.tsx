// app/auctions/[id]/page.tsx
'use client';

import { useParams, useRouter } from 'next/navigation';
import { getAuctionById } from '@/src/utils/auctionData';
import AuctionDetail from '@/src/components/AuctionDetail';

export default function AuctionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Get the auction by ID
  const auction = getAuctionById(id);

  // If auction not found, show error
  if (!auction) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Auction Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The auction with ID {id} does not exist.
          </p>
          <button
            onClick={() => router.push('/auctions')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            ← Back to Auctions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header with Back Button */}
      <header className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/auctions')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            <span className="text-xl">←</span>
            Back to Auctions
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <AuctionDetail auction={auction} />
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 border-t border-gray-300 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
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
