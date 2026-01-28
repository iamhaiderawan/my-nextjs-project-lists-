// components/AuctionCard.tsx
'use client';

import Link from 'next/link';
import { AuctionItem } from '@/src/utils/auctionData';

interface AuctionCardProps {
  auction: AuctionItem;
}

export default function AuctionCard({ auction }: AuctionCardProps) {
  return (
    <Link href={`/auctions/${auction.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer group">
        {/* Image Container */}
        <div className="relative h-48 bg-gray-200 overflow-hidden">
          <img
            src={auction.image}
            alt={auction.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              // Fallback if image doesn't exist
              e.currentTarget.src =
                'https://via.placeholder.com/400x300?text=No+Image';
            }}
          />

          {/* Status Badge */}
          <div
            className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-semibold ${
              auction.status === 'active'
                ? 'bg-green-500 text-white'
                : 'bg-gray-500 text-white'
            }`}
          >
            {auction.status === 'active' ? '🟢 Active' : '⚫ Ended'}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-4">
          {/* Category */}
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {auction.category}
          </p>

          {/* Item Name */}
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {auction.name}
          </h3>

          {/* Description Preview */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {auction.description}
          </p>

          {/* Pricing Info */}
          <div className="border-t pt-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500">Base Value</span>
              <span className="text-sm font-semibold text-gray-700">
                PKR {auction.baseValue.toLocaleString()}
              </span>
            </div>

            {auction.currentHighestBid > 0 ? (
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Current Bid</span>
                <span className="text-lg font-bold text-green-600">
                  PKR {auction.currentHighestBid.toLocaleString()}
                </span>
              </div>
            ) : (
              <div className="text-center py-2">
                <span className="text-sm text-gray-500 italic">
                  No bids yet
                </span>
              </div>
            )}
          </div>

          {/* Bid Count */}
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>📊 {auction.totalBids} bids</span>
            {auction.highestBidder && <span>👤 {auction.highestBidder}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
