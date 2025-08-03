// Sample property data for demonstration
export const sampleProperties = [
  {
    id: 1,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=400&fit=crop'
    ],
    title: 'Modern Downtown Apartment',
    type: 'Entire apartment',
    location: 'New York, NY',
    price: 189,
    rating: 4.95,
    reviewCount: 127,
    isGuestFavorite: true,
    dates: 'Dec 15-20'
  },
  {
    id: 2,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=400&fit=crop'
    ],
    title: 'Cozy Beach House',
    type: 'Entire house',
    location: 'Malibu, CA',
    price: 299,
    rating: 4.87,
    reviewCount: 89,
    isGuestFavorite: false,
    dates: 'Available'
  },
  {
    id: 3,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=400&fit=crop'
    ],
    title: 'Mountain Cabin Retreat',
    type: 'Entire cabin',
    location: 'Aspen, CO',
    price: 245,
    rating: 4.92,
    reviewCount: 156,
    isGuestFavorite: true,
    dates: 'Jan 5-12'
  },
  {
    id: 4,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=400&fit=crop'
    ],
    title: 'Urban Loft Studio',
    type: 'Private room',
    location: 'San Francisco, CA',
    price: 125,
    rating: 4.78,
    reviewCount: 203,
    isGuestFavorite: false,
    dates: 'Available'
  },
  {
    id: 5,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=400&h=400&fit=crop'
    ],
    title: 'Lakefront Villa',
    type: 'Entire villa',
    location: 'Lake Tahoe, CA',
    price: 450,
    rating: 4.96,
    reviewCount: 78,
    isGuestFavorite: true,
    dates: 'Feb 10-17'
  },
  {
    id: 6,
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&h=400&fit=crop'
    ],
    title: 'Historic Brownstone',
    type: 'Entire apartment',
    location: 'Boston, MA',
    price: 175,
    rating: 4.83,
    reviewCount: 94,
    isGuestFavorite: false,
    dates: 'Available'
  },
  {
    id: 7,
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600566752229-450a5ba3c5b5?w=400&h=400&fit=crop'
    ],
    title: 'Desert Oasis',
    type: 'Entire house',
    location: 'Scottsdale, AZ',
    price: 320,
    rating: 4.89,
    reviewCount: 112,
    isGuestFavorite: true,
    dates: 'Mar 3-10'
  },
  {
    id: 8,
    images: [
      'https://images.unsplash.com/photo-1600566752734-d1d394a17cbc?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600566753051-6a31a5b0e5d5?w=400&h=400&fit=crop'
    ],
    title: 'City Penthouse',
    type: 'Entire apartment',
    location: 'Miami, FL',
    price: 380,
    rating: 4.91,
    reviewCount: 67,
    isGuestFavorite: false,
    dates: 'Available'
  }
];

export const featuredDestinations = [
  {
    title: 'Popular homes in New York',
    properties: sampleProperties.slice(0, 4)
  },
  {
    title: 'Trending in California',
    properties: sampleProperties.slice(1, 5)
  },
  {
    title: 'Unique stays',
    properties: sampleProperties.slice(2, 6)
  }
];

