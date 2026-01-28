// utils/auctionData.ts
// Mock auction data (simulates database)

export interface AuctionItem {
  id: string; // Unique ID (e.g., "L-001")
  name: string; // Item name
  description: string; // Detailed description
  baseValue: number; // Starting/minimum bid
  currentHighestBid: number; // Current highest bid amount
  highestBidder: string | null; // Who placed highest bid (PAA-XXX)
  image: string; // Image path
  status: 'active' | 'ended'; // Auction status
  category: string; // Item category
  totalBids: number; // Number of bids placed
}

// Sample auction items (mock database)
export const auctionItems: AuctionItem[] = [
  {
    id: 'L-001',
    name: 'Smart Watch (Zero Luna)',
    description:
      'Premium smartwatch with fitness tracking, heart rate monitor, and waterproof design. Found in Terminal 1 waiting area. Unclaimed for 90 days.',
    baseValue: 500,
    currentHighestBid: 2600,
    highestBidder: 'PAA-003',
    image: '/auctions/watch.png',
    status: 'active',
    category: 'Electronics',
    totalBids: 8,
  },
  {
    id: 'L-002',
    name: 'Winter Jacket',
    description:
      'High-quality winter jacket, brand new condition. Size: Large. Found in baggage claim area. Unclaimed for 60 days.',
    baseValue: 1000,
    currentHighestBid: 1500,
    highestBidder: 'PAA-001',
    image: '/auctions/jacket.png',
    status: 'active',
    category: 'Clothing',
    totalBids: 5,
  },
  {
    id: 'L-003',
    name: 'Laptop Bag',
    description:
      'Professional leather laptop bag with multiple compartments. Fits up to 15-inch laptops. Found in security checkpoint. Unclaimed for 45 days.',
    baseValue: 800,
    currentHighestBid: 1200,
    highestBidder: 'PAA-005',
    image: '/auctions/laptop.png',
    status: 'active',
    category: 'Accessories',
    totalBids: 6,
  },
  {
    id: 'L-004',
    name: 'Running Shoes',
    description:
      'Brand new athletic running shoes, size 42. Premium cushioning and support. Found in departure lounge. Unclaimed for 30 days.',
    baseValue: 600,
    currentHighestBid: 900,
    highestBidder: 'PAA-002',
    image: '/auctions/shoes.png',
    status: 'active',
    category: 'Footwear',
    totalBids: 4,
  },
  {
    id: 'L-005',
    name: 'Wireless Headphones',
    description:
      'Noise-canceling wireless headphones with premium sound quality. Includes charging case. Found in Terminal 2. Unclaimed for 50 days.',
    baseValue: 1500,
    currentHighestBid: 2100,
    highestBidder: 'PAA-004',
    image: '/auctions/phone.png',
    status: 'active',
    category: 'Electronics',
    totalBids: 9,
  },
  {
    id: 'L-006',
    name: 'Travel Backpack',
    description:
      'Durable travel backpack with anti-theft features and USB charging port. Perfect for travelers. Found in arrivals area. Unclaimed for 70 days.',
    baseValue: 400,
    currentHighestBid: 700,
    highestBidder: 'PAA-001',
    image: '/auctions/bag.png',
    status: 'active',
    category: 'Accessories',
    totalBids: 3,
  },
  {
    id: 'L-007',
    name: 'Digital Camera',
    description:
      'Professional digital camera with 24MP sensor. Includes lens and carrying case. Found in VIP lounge. Unclaimed for 80 days.',
    baseValue: 2000,
    currentHighestBid: 2500,
    highestBidder: 'PAA-002',
    image: '/auctions/camera.png', // Reusing image for demo
    status: 'active',
    category: 'Electronics',
    totalBids: 1,
  },
  {
    id: 'L-008',
    name: 'Designer Sunglasses',
    description:
      'Premium designer sunglasses with UV protection. Comes with original case. Found in business class lounge. Unclaimed for 40 days.',
    baseValue: 300,
    currentHighestBid: 500,
    highestBidder: 'PAA-001',
    image: '/auctions/sunglasses.png', // Reusing image for demo
    status: 'active',
    category: 'Accessories',
    totalBids: 1,
  },
];

/**
 * Get all auction items
 */
export const getAllAuctions = (): AuctionItem[] => {
  return auctionItems;
};

/**
 * Get only active auctions
 */
export const getActiveAuctions = (): AuctionItem[] => {
  return auctionItems.filter((item) => item.status === 'active');
};

/**
 * Get auction by ID
 */
export const getAuctionById = (id: string): AuctionItem | undefined => {
  return auctionItems.find((item) => item.id === id);
};

/**
 * Get auctions by category
 */
export const getAuctionsByCategory = (category: string): AuctionItem[] => {
  return auctionItems.filter((item) => item.category === category);
};
