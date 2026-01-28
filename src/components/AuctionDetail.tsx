// components/AuctionDetail.tsx
'use client';

import { useState } from 'react';
import { AuctionItem } from '@/src/utils/auctionData';
import BidForm, { BidData } from './BdForm';

interface AuctionDetailProps {
  auction: AuctionItem;
}

export default function AuctionDetail({ auction }: AuctionDetailProps) {
  const [showBidForm, setShowBidForm] = useState(false);
  const [localHighestBid, setLocalHighestBid] = useState(
    auction.currentHighestBid
  );
  const [localTotalBids, setLocalTotalBids] = useState(auction.totalBids);

  // Handle when user places a bid
  const handleBidSubmit = (bidData: BidData) => {
    console.log('Bid placed on auction:', auction.id, bidData);

    // Update local state (in real app, this would update database)
    setLocalHighestBid(bidData.amount);
    setLocalTotalBids((prev) => prev + 1);

    // Close the bid form after successful bid
    setTimeout(() => {
      setShowBidForm(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Image Section */}
      <div className="relative h-64 md:h-96 bg-gray-200">
        <img
          src={auction.image}
          alt={auction.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src =
              'https://via.placeholder.com/800x400?text=No+Image';
          }}
        />

        {/* Status Badge */}
        <div
          className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
            auction.status === 'active'
              ? 'bg-green-500 text-white'
              : 'bg-gray-500 text-white'
          }`}
        >
          {auction.status === 'active'
            ? '🟢 Active Auction'
            : '⚫ Auction Ended'}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8">
        {/* Category */}
        <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
          {auction.category}
        </p>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          {auction.name}
        </h1>

        {/* Description */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Description
          </h2>
          <p className="text-gray-600 leading-relaxed">{auction.description}</p>
        </div>

        {/* Auction Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Base Value */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">Base Value</p>
            <p className="text-2xl font-bold text-blue-600">
              PKR {auction.baseValue.toLocaleString()}
            </p>
          </div>

          {/* Current Highest Bid */}
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <p className="text-sm text-gray-600 mb-1">Current Highest Bid</p>
            <p className="text-2xl font-bold text-green-600">
              {localHighestBid > 0
                ? `PKR ${localHighestBid.toLocaleString()}`
                : 'No bids yet'}
            </p>
          </div>

          {/* Highest Bidder */}
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-gray-600 mb-1">Highest Bidder</p>
            <p className="text-xl font-semibold text-purple-600">
              {auction.highestBidder || 'None yet'}
            </p>
          </div>

          {/* Total Bids */}
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <p className="text-sm text-gray-600 mb-1">Total Bids</p>
            <p className="text-xl font-semibold text-yellow-600">
              {localTotalBids} {localTotalBids === 1 ? 'bid' : 'bids'}
            </p>
          </div>
        </div>

        {/* Bid Form Section */}
        {auction.status === 'active' && (
          <div className="border-t pt-6">
            {!showBidForm ? (
              <div className="text-center">
                <button
                  onClick={() => setShowBidForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-md hover:shadow-lg"
                >
                  🔨 PLACE YOUR BID
                </button>
                <p className="text-sm text-gray-500 mt-2">
                  Minimum bid: PKR {auction.baseValue.toLocaleString()}
                </p>
              </div>
            ) : (
              <div className="max-w-md mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Place Your Bid
                  </h3>
                  <button
                    onClick={() => setShowBidForm(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                <BidForm
                  minBid={Math.max(auction.baseValue, localHighestBid + 100)}
                  lotName={auction.name}
                  onBidSubmit={handleBidSubmit}
                />
              </div>
            )}
          </div>
        )}

        {auction.status === 'ended' && (
          <div className="border-t pt-6">
            <div className="bg-gray-100 rounded-lg p-6 text-center">
              <p className="text-gray-600 font-semibold">
                This auction has ended
              </p>
              {auction.highestBidder && (
                <p className="text-sm text-gray-500 mt-2">
                  Winner: {auction.highestBidder} with PKR{' '}
                  {auction.currentHighestBid.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
