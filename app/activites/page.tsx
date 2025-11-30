"use client";
import React, { useState, useEffect } from 'react';
import { Star, Filter, MapPin, Clock, Users, Heart, Calendar, TrendingUp } from 'lucide-react';

// Types
interface Activity {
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
  activityType: string;
  included: string[];
  highlights: string[];
}

// Main Activities Page Component
const ActivitiesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All Activities');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [difficulty, setDifficulty] = useState('all');
  const [activityType, setActivityType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [favoriteActivities, setFavoriteActivities] = useState<number[]>([]);
  const [heroImage, setHeroImage] = useState('');

  // Activity categories
  const categories = [
    'All Activities',
    'Adventure',
    'Cultural',
    'Water Sports',
    'Hiking',
    'Wildlife',
    'Food & Drink',
    'City Tours'
  ];

  // Activity types
  const activityTypes = [
    'all',
    'outdoor',
    'indoor',
    'group',
    'private',
    'family',
    'luxury'
  ];

  // Static activities data with direct image URLs
  const activities: Activity[] = [
    { 
      id: 1,
      title: "Sunrise Hot Air Balloon Ride", 
      location: "Cappadocia", 
      country: "Turkey", 
      rating: 4.9, 
      reviews: 428, 
      duration: "3 hours", 
      price: 299,
      category: "Adventure",
      difficulty: "Easy",
      groupSize: "12 people",
      featured: true,
      activityType: "outdoor",
      included: ["Hotel pickup", "Champagne breakfast", "Certificate"],
      highlights: ["Sunrise views", "Fairy chimneys", "Photo session"],
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80",
      altText: "Hot air balloons at sunrise in Cappadocia"
    },
    { 
      id: 2,
      title: "Traditional Cooking Class", 
      location: "Bangkok", 
      country: "Thailand", 
      rating: 4.8, 
      reviews: 312, 
      duration: "4 hours", 
      price: 89,
      category: "Food & Drink",
      difficulty: "Easy",
      groupSize: "8 people",
      featured: false,
      activityType: "indoor",
      included: ["All ingredients", "Recipe book", "Lunch"],
      highlights: ["Local market tour", "5 dishes", "Vegetarian options"],
      imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
      altText: "Traditional Thai cooking class"
    },
    { 
      id: 3,
      title: "Scuba Diving Adventure", 
      location: "Great Barrier Reef", 
      country: "Australia", 
      rating: 4.9, 
      reviews: 567, 
      duration: "6 hours", 
      price: 199,
      category: "Water Sports",
      difficulty: "Moderate",
      groupSize: "6 people",
      featured: true,
      activityType: "outdoor",
      included: ["Equipment rental", "Instructor", "Lunch"],
      highlights: ["Coral gardens", "Marine life", "Underwater photos"],
      imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&q=80",
      altText: "Scuba diving in Great Barrier Reef"
    },
    { 
      id: 4,
      title: "Ancient Temple Tour", 
      location: "Angkor Wat", 
      country: "Cambodia", 
      rating: 4.7, 
      reviews: 289, 
      duration: "5 hours", 
      price: 75,
      category: "Cultural",
      difficulty: "Easy",
      groupSize: "15 people",
      featured: false,
      activityType: "outdoor",
      included: ["Guide", "Temple pass", "Water"],
      highlights: ["Sunrise at Angkor Wat", "Bayon Temple", "Ta Prohm"],
      imageUrl: "https://images.unsplash.com/photo-1552465011-bf9c683aef12?w=600&h=400&fit=crop&q=80",
      altText: "Angkor Wat temple complex"
    },
    { 
      id: 5,
      title: "Mountain Trekking Experience", 
      location: "Mount Fuji", 
      country: "Japan", 
      rating: 4.8, 
      reviews: 198, 
      duration: "8 hours", 
      price: 149,
      category: "Hiking",
      difficulty: "Difficult",
      groupSize: "10 people",
      featured: true,
      activityType: "outdoor",
      included: ["Guide", "Equipment", "Lunch"],
      highlights: ["Summit view", "Volcanic landscape", "Wildlife spotting"],
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80",
      altText: "Mount Fuji hiking trail"
    },
    { 
      id: 6,
      title: "Wildlife Safari Drive", 
      location: "Maasai Mara", 
      country: "Kenya", 
      rating: 4.9, 
      reviews: 445, 
      duration: "4 hours", 
      price: 120,
      category: "Wildlife",
      difficulty: "Easy",
      groupSize: "6 people",
      featured: false,
      activityType: "outdoor",
      included: ["Expert guide", "Safari vehicle", "Refreshments"],
      highlights: ["Big Five", "Bird watching", "Sunset views"],
      imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
      altText: "African wildlife safari"
    },
    { 
      id: 7,
      title: "City Bike Tour", 
      location: "Amsterdam", 
      country: "Netherlands", 
      rating: 4.7, 
      reviews: 321, 
      duration: "3 hours", 
      price: 45,
      category: "City Tours",
      difficulty: "Easy",
      groupSize: "12 people",
      featured: false,
      activityType: "outdoor",
      included: ["Bike rental", "Guide", "Coffee break"],
      highlights: ["Canals", "Historic sites", "Local insights"],
      imageUrl: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=600&h=400&fit=crop&q=80",
      altText: "Bike tour in Amsterdam"
    },
    { 
      id: 8,
      title: "Wine Tasting Experience", 
      location: "Tuscany", 
      country: "Italy", 
      rating: 4.8, 
      reviews: 267, 
      duration: "3 hours", 
      price: 85,
      category: "Food & Drink",
      difficulty: "Easy",
      groupSize: "8 people",
      featured: true,
      activityType: "indoor",
      included: ["Wine tasting", "Cheese platter", "Vineyard tour"],
      highlights: ["Local wines", "Expert sommelier", "Beautiful scenery"],
      imageUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&h=400&fit=crop&q=80",
      altText: "Wine tasting in Tuscany"
    },
    { 
      id: 9,
      title: "Surfing Lessons", 
      location: "Bali", 
      country: "Indonesia", 
      rating: 4.6, 
      reviews: 512, 
      duration: "2 hours", 
      price: 65,
      category: "Water Sports",
      difficulty: "Moderate",
      groupSize: "4 people",
      featured: false,
      activityType: "outdoor",
      included: ["Instructor", "Surfboard", "Rash guard"],
      highlights: ["Beginner friendly", "Small groups", "Beautiful beach"],
      imageUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&h=400&fit=crop&q=80",
      altText: "Surfing lessons in Bali"
    },
    { 
      id: 10,
      title: "Northern Lights Tour", 
      location: "Tromsø", 
      country: "Norway", 
      rating: 4.8, 
      reviews: 189, 
      duration: "5 hours", 
      price: 159,
      category: "Adventure",
      difficulty: "Easy",
      groupSize: "15 people",
      featured: true,
      activityType: "outdoor",
      included: ["Guide", "Hot drinks", "Photos"],
      highlights: ["Aurora hunting", "Arctic landscape", "Professional guide"],
      imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&q=80",
      altText: "Northern lights in Norway"
    },
    { 
      id: 11,
      title: "Private Helicopter Tour", 
      location: "New York", 
      country: "USA", 
      rating: 4.9, 
      reviews: 298, 
      duration: "1 hour", 
      price: 599,
      category: "Adventure",
      difficulty: "Easy",
      groupSize: "Private",
      featured: true,
      activityType: "luxury",
      included: ["Private helicopter", "Pilot guide", "Headsets"],
      highlights: ["Skyline views", "Statue of Liberty", "Central Park"],
      imageUrl: "https://images.unsplash.com/photo-1442570468985-f63ed5de9086?w=600&h=400&fit=crop&q=80",
      altText: "Helicopter tour over New York"
    },
    { 
      id: 12,
      title: "Traditional Pottery Workshop", 
      location: "Marrakech", 
      country: "Morocco", 
      rating: 4.7, 
      reviews: 156, 
      duration: "3 hours", 
      price: 55,
      category: "Cultural",
      difficulty: "Easy",
      groupSize: "6 people",
      featured: false,
      activityType: "indoor",
      included: ["Materials", "Instructor", "Your creation"],
      highlights: ["Traditional techniques", "Hands-on experience", "Cultural immersion"],
      imageUrl: "https://images.unsplash.com/photo-1572017932224-6f2b8b5b9b0c?w=600&h=400&fit=crop&q=80",
      altText: "Pottery workshop in Morocco"
    }
  ];

  // Set hero image directly
  useEffect(() => {
    setHeroImage('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=600&fit=crop&q=80');
  }, []);

  // Filter activities based on selected filters
  const filteredActivities = activities.filter(activity => {
    const categoryMatch = activeCategory === 'All Activities' || activity.category === activeCategory;
    const priceMatch = activity.price >= priceRange[0] && activity.price <= priceRange[1];
    const difficultyMatch = difficulty === 'all' || activity.difficulty === difficulty;
    const typeMatch = activityType === 'all' || activity.activityType === activityType;
    
    return categoryMatch && priceMatch && difficultyMatch && typeMatch;
  });

  // Sort activities
  const sortedActivities = [...filteredActivities].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'duration':
        return a.duration.localeCompare(b.duration);
      case 'popular':
      default:
        return b.reviews - a.reviews;
    }
  });

  // Toggle favorite
  const toggleFavorite = (activityId: number) => {
    setFavoriteActivities(prev =>
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  // Reset filters
  const resetFilters = () => {
    setActiveCategory('All Activities');
    setSortBy('popular');
    setPriceRange([0, 5000]);
    setDifficulty('all');
    setActivityType('all');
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
            Discover Amazing <span className="text-[#EB662B]">Activities</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Find unforgettable experiences and adventures from around the world
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">500+</div>
              <div className="text-gray-300">Activities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-gray-300">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2">10K+</div>
              <div className="text-gray-300">Happy Customers</div>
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
                {activeCategory === 'All Activities' ? 'All Activities' : activeCategory + ' Activities'}
              </h2>
              <p className="text-gray-600">
                Showing {sortedActivities.length} of {activities.length} activities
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
                <option value="duration">Duration</option>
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
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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

                {/* Activity Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Activity Type
                  </label>
                  <select
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none"
                  >
                    <option value="all">All Types</option>
                    <option value="outdoor">Outdoor</option>
                    <option value="indoor">Indoor</option>
                    <option value="group">Group</option>
                    <option value="private">Private</option>
                    <option value="family">Family</option>
                    <option value="luxury">Luxury</option>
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

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                isFavorite={favoriteActivities.includes(activity.id)}
                onToggleFavorite={() => toggleFavorite(activity.id)}
              />
            ))}
          </div>

          {/* No Results */}
          {sortedActivities.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No activities found</h3>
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

// Activity Card Component
const ActivityCard = ({ activity, isFavorite, onToggleFavorite }: { 
  activity: Activity; 
  isFavorite: boolean; 
  onToggleFavorite: () => void; 
}) => {
  const [imgError, setImgError] = useState(false);

  const fallbackImages: { [key: string]: string } = {
    "Adventure": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
    "Cultural": "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop&q=80",
    "Water Sports": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=80",
    "Hiking": "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=600&h=400&fit=crop&q=80",
    "Wildlife": "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
    "Food & Drink": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop&q=80",
    "City Tours": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop&q=80",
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
          src={imgError ? getFallbackImage(activity.category) : activity.imageUrl}
          alt={activity.altText}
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
            {activity.category}
          </span>
        </div>

        {/* Featured Badge */}
        {activity.featured && (
          <div className="absolute top-3 left-24">
            <span className="bg-[#EB662B] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              <TrendingUp className="w-3 h-3 inline mr-1" />
              Featured
            </span>
          </div>
        )}

        {/* Duration Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-black/70 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {activity.duration}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{activity.location}, {activity.country}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#EB662B] transition-colors duration-300">
          {activity.title}
        </h3>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="ml-1 font-semibold text-gray-900">{activity.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({activity.reviews} reviews)</span>
          </div>
          
          {/* Difficulty */}
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
            activity.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
            activity.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {activity.difficulty}
          </span>
        </div>

        {/* Activity Type */}
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <Calendar className="w-4 h-4 mr-1" />
          <span className="capitalize">{activity.activityType}</span>
        </div>

        {/* Group Size */}
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <Users className="w-4 h-4 mr-1" />
          <span>{activity.groupSize}</span>
        </div>

        {/* Highlights */}
        <div className="mb-4">
          <div className="text-sm text-gray-500 mb-2">Highlights:</div>
          <div className="flex flex-wrap gap-1">
            {activity.highlights.slice(0, 2).map((highlight, index) => (
              <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                {highlight}
              </span>
            ))}
            {activity.highlights.length > 2 && (
              <span className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">
                +{activity.highlights.length - 2} more
              </span>
            )}
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-sm text-gray-500">From</span>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-[#EB662B]">${activity.price}</span>
              <span className="text-gray-500 text-sm">/person</span>
            </div>
          </div>
          <button className="bg-[#EB662B] text-white px-4 py-2 rounded-lg hover:bg-[#d3551e] transition-colors text-sm font-semibold">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPage;