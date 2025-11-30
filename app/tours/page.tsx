"use client";
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Star, Filter, MapPin, Clock, Users, Heart } from 'lucide-react';

// Types
interface Tour {
  id: number;
  title: string;
  location: string;
  country: string;
  rating: number;
  reviews: number;
  duration: string;
  price: number;
  imageUrl: string;
  altText: string;
  category: string;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
  groupSize: string;
  featured?: boolean;
}

// Main Tours Page Component
const ToursPage = () => {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All Tours');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [difficulty, setDifficulty] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [favoriteTours, setFavoriteTours] = useState<number[]>([]);
  const [heroImage, setHeroImage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateQuery, setDateQuery] = useState('');

  // Tour categories
  const categories = [
    'All Tours',
    'Adventure',
    'Cultural',
    'Beach',
    'Mountain',
    'Wildlife',
    'Luxury',
    'Family'
  ];

  // Static tours data with direct image URLs - NO API CALLS
  const tours: Tour[] = [
    { 
      id: 1,
      title: "Machu Picchu Classic 4-Day Trek", 
      location: "Cusco", 
      country: "Peru", 
      rating: 4.9, 
      reviews: 428, 
      duration: "4 days", 
      price: 899,
      category: "Adventure",
      difficulty: "Moderate",
      groupSize: "12 people",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&h=400&fit=crop&q=80",
      altText: "Machu Picchu ruins with mountains"
    },
    { 
      id: 2,
      title: "Santorini Island Hopping Tour", 
      location: "Santorini", 
      country: "Greece", 
      rating: 4.8, 
      reviews: 312, 
      duration: "7 days", 
      price: 1299,
      category: "Beach",
      difficulty: "Easy",
      groupSize: "15 people",
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop&q=80",
      altText: "Santorini white buildings with blue domes"
    },
    { 
      id: 3,
      title: "African Safari Adventure", 
      location: "Serengeti", 
      country: "Tanzania", 
      rating: 4.9, 
      reviews: 567, 
      duration: "8 days", 
      price: 2499,
      category: "Wildlife",
      difficulty: "Easy",
      groupSize: "8 people",
      imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
      altText: "African safari with elephants"
    },
    { 
      id: 4,
      title: "Bali Cultural Experience", 
      location: "Ubud", 
      country: "Indonesia", 
      rating: 4.7, 
      reviews: 289, 
      duration: "5 days", 
      price: 699,
      category: "Cultural",
      difficulty: "Easy",
      groupSize: "10 people",
      imageUrl: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&h=400&fit=crop&q=80",
      altText: "Bali rice terraces"
    },
    { 
      id: 5,
      title: "Swiss Alps Hiking Expedition", 
      location: "Interlaken", 
      country: "Switzerland", 
      rating: 4.8, 
      reviews: 198, 
      duration: "6 days", 
      price: 1799,
      category: "Mountain",
      difficulty: "Difficult",
      groupSize: "6 people",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80",
      altText: "Swiss Alps mountains"
    },
    { 
      id: 6,
      title: "Maldives Luxury Escape", 
      location: "North Malé Atoll", 
      country: "Maldives", 
      rating: 4.9, 
      reviews: 445, 
      duration: "5 days", 
      price: 3299,
      category: "Luxury",
      difficulty: "Easy",
      groupSize: "Private",
      imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=400&fit=crop&q=80",
      altText: "Maldives overwater bungalow"
    },
    { 
      id: 7,
      title: "Ancient Japan Discovery", 
      location: "Kyoto", 
      country: "Japan", 
      rating: 4.7, 
      reviews: 321, 
      duration: "7 days", 
      price: 1599,
      category: "Cultural",
      difficulty: "Easy",
      groupSize: "12 people",
      imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop&q=80",
      altText: "Kyoto temple with cherry blossoms"
    },
    { 
      id: 8,
      title: "New Zealand Extreme Adventure", 
      location: "Queenstown", 
      country: "New Zealand", 
      rating: 4.8, 
      reviews: 267, 
      duration: "10 days", 
      price: 2199,
      category: "Adventure",
      difficulty: "Difficult",
      groupSize: "8 people",
      imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=600&h=400&fit=crop&q=80",
      altText: "New Zealand mountains and lake"
    },
    { 
      id: 9,
      title: "Orlando Family Fun Package", 
      location: "Orlando", 
      country: "USA", 
      rating: 4.6, 
      reviews: 512, 
      duration: "5 days", 
      price: 1499,
      category: "Family",
      difficulty: "Easy",
      groupSize: "Family",
      imageUrl: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&h=400&fit=crop&q=80",
      altText: "Disney World castle"
    },
    { 
      id: 10,
      title: "Iceland Northern Lights Tour", 
      location: "Reykjavik", 
      country: "Iceland", 
      rating: 4.8, 
      reviews: 189, 
      duration: "6 days", 
      price: 1899,
      category: "Adventure",
      difficulty: "Moderate",
      groupSize: "10 people",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80",
      altText: "Northern lights in Iceland"
    },
    { 
      id: 11,
      title: "Dubai Luxury Experience", 
      location: "Dubai", 
      country: "UAE", 
      rating: 4.7, 
      reviews: 298, 
      duration: "4 days", 
      price: 1999,
      category: "Luxury",
      difficulty: "Easy",
      groupSize: "Private",
      imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop&q=80",
      altText: "Dubai skyline with Burj Khalifa"
    },
    { 
      id: 12,
      title: "Thailand Island Paradise", 
      location: "Phi Phi Islands", 
      country: "Thailand", 
      rating: 4.8, 
      reviews: 423, 
      duration: "7 days", 
      price: 899,
      category: "Beach",
      difficulty: "Easy",
      groupSize: "15 people",
      imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=600&h=400&fit=crop&q=80",
      altText: "Thailand beach with clear water"
    }
  ];

  useEffect(() => {
    // Set hero image (can be dynamic based on search in the future)
    setHeroImage('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=600&fit=crop&q=80');
    
    // Initialize state from URL search params
    const destination = searchParams.get('destination');
    const date = searchParams.get('date');
    const type = searchParams.get('type');

    if (destination) {
      setSearchQuery(destination);
    }
    if (date) {
      setDateQuery(date);
    }
    // A simple mapping from tour type to category
    const tourTypeToCategory: { [key: string]: string } = {
      "Adventure Expeditions": "Adventure",
      "Relaxation Getaways": "Beach",
      "Family Packages": "Family",
      "Luxury Experiences": "Luxury",
      "Cultural Immersions": "Cultural",
    };
    const category = type ? tourTypeToCategory[type] : null;

    if (category && categories.includes(category)) {
      setActiveCategory(category);
    } else if (type === 'All Tours') {
      setActiveCategory('All Tours');
    }

  }, [searchParams]);

  // Filter tours based on selected filters
  const filteredTours = tours.filter(tour => {
    const categoryMatch = activeCategory === 'All Tours' || tour.category === activeCategory;
    const priceMatch = tour.price >= priceRange[0] && tour.price <= priceRange[1];
    const difficultyMatch = difficulty === 'all' || tour.difficulty === difficulty;
    const searchMatch = searchQuery 
      ? tour.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        tour.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.country.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    
    return categoryMatch && priceMatch && difficultyMatch && searchMatch;
  });

  // Sort tours
  const sortedTours = [...filteredTours].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'popular':
      default:
        return b.reviews - a.reviews;
    }
  });

  // Toggle favorite
  const toggleFavorite = (tourId: number) => {
    setFavoriteTours(prev =>
      prev.includes(tourId)
        ? prev.filter(id => id !== tourId)
        : [...prev, tourId]
    );
  };

  // Reset filters
  const resetFilters = () => {
    setActiveCategory('All Tours');
    setSortBy('popular');
    setPriceRange([0, 5000]);
    setDifficulty('all');
    setSearchQuery('');
    setDateQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section 
        className="relative text-white py-32 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: heroImage ? `url(${heroImage})` : 'none',
          backgroundColor: !heroImage ? '#1e40af' : 'transparent'
        }}
      >
        {/* Dark Overlay for Brightness Control */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Amazing <span className="text-[#EB662B]">Tours</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Explore our handpicked collection of unforgettable travel experiences around the world
          </p>
          
          {/* Search Bar */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 max-w-4xl mx-auto shadow-2xl border border-white/20">
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 p-4">
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#EB662B] outline-none text-gray-800"
              />
              <input
                type="text"
                placeholder="When are you traveling?"
                value={dateQuery}
                onChange={(e) => setDateQuery(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#EB662B] outline-none text-gray-800"
              />
              <button className="bg-[#EB662B] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#d3551e] transition-colors shadow-lg">
                Search Tours
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header with Filters */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 space-y-4 lg:space-y-0">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {activeCategory === 'All Tours' ? 'All Tours' : activeCategory + ' Tours'}
              </h2>
              <p className="text-gray-600">
                Showing {sortedTours.length} of {tours.length} tours
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 bg-white px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>$0</span>
                    <span>$5000</span>
                  </div>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none"
                  >
                    <option value="all">All Levels</option>
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Difficult">Difficult</option>
                  </select>
                </div>

                {/* Reset Filters */}
                <div className="flex items-end">
                  <button
                    onClick={resetFilters}
                    className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#EB662B] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                isFavorite={favoriteTours.includes(tour.id)}
                onToggleFavorite={() => toggleFavorite(tour.id)}
              />
            ))}
          </div>

          {/* No Results */}
          {sortedTours.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No tours found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your filters or search criteria
              </p>
              <button
                onClick={resetFilters}
                className="bg-[#EB662B] text-white px-6 py-3 rounded-lg hover:bg-[#d3551e] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// Tour Card Component
const TourCard = ({ tour, isFavorite, onToggleFavorite }: { 
  tour: Tour; 
  isFavorite: boolean; 
  onToggleFavorite: () => void; 
}) => {
  const [imgError, setImgError] = useState(false);

  const fallbackImages: { [key: string]: string } = {
    "Adventure": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
    "Beach": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&q=80",
    "Cultural": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop&q=80",
    "Mountain": "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=600&h=400&fit=crop&q=80",
    "Wildlife": "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
    "Luxury": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80",
    "Family": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&q=80",
    "default": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop&q=80"
  };

  const getFallbackImage = (category: string) => {
    return fallbackImages[category] || fallbackImages.default;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer border border-gray-100">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imgError ? getFallbackImage(tour.category) : tour.imageUrl}
          alt={tour.altText}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          onError={() => setImgError(true)}
        />
        
        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-gray-600 hover:bg-white'
          }`}
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} 
          />
        </button>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full">
            {tour.category}
          </span>
        </div>

        {/* Featured Badge */}
        {tour.featured && (
          <div className="absolute top-3 left-24">
            <span className="bg-[#EB662B] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{tour.location}, {tour.country}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#EB662B] transition-colors duration-300">
          {tour.title}
        </h3>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="ml-1 font-semibold text-gray-900">{tour.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({tour.reviews} reviews)</span>
          </div>
          
          {/* Difficulty */}
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
            tour.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
            tour.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {tour.difficulty}
          </span>
        </div>

        {/* Tour Details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>{tour.duration}</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>{tour.groupSize}</span>
            </div>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-sm text-gray-500">From</span>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-[#EB662B]">${tour.price}</span>
              <span className="text-gray-500 text-sm">/person</span>
            </div>
          </div>
          <button className="bg-[#EB662B] text-white px-4 py-2 rounded-lg hover:bg-[#d3551e] transition-colors text-sm font-semibold">
            View Tour
          </button>
        </div>
      </div>
    </div>
  );
};

export default ToursPage;