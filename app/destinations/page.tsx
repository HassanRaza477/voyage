'use client';
import { useState, useEffect, useMemo } from 'react';

interface Destination {
  id: number;
  name: string;
  country: string;
  continent: string;
  description: string;
  image: string;
  rating: number;
  bestTime: string;
  priceRange: string;
  attractions: string[];
  isFeatured?: boolean;
  travelers: number;
  packages: number;
}

const DestinationsPage = () => {
  const [selectedContinent, setSelectedContinent] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(9);
  const [sortBy, setSortBy] = useState('popularity');
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Bali",
      country: "Indonesia",
      continent: "asia",
      description: "The Island of Gods with stunning beaches, ancient temples, and vibrant culture. Experience the perfect blend of spiritual tranquility and tropical paradise.",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      bestTime: "April - October",
      priceRange: "$$",
      attractions: ["Beaches", "Temples", "Rice Terraces", "Waterfalls", "Cultural Villages"],
      isFeatured: true,
      travelers: 12500,
      packages: 45
    },
    {
      id: 2,
      name: "Paris",
      country: "France",
      continent: "europe",
      description: "The City of Light, famous for its art, fashion, gastronomy, and culture. Discover romantic streets and world-class museums.",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      bestTime: "June - August",
      priceRange: "$$$",
      attractions: ["Eiffel Tower", "Louvre Museum", "Notre Dame", "Champs-Élysées", "Seine River"],
      travelers: 18900,
      packages: 62
    },
    {
      id: 3,
      name: "Tokyo",
      country: "Japan",
      continent: "asia",
      description: "A bustling metropolis where traditional culture meets technological innovation. Experience ancient temples alongside futuristic skyscrapers.",
      image: "https://images.unsplash.com/photo-1540959733332-7d6d4de4d371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      bestTime: "March - May",
      priceRange: "$$$",
      attractions: ["Shibuya Crossing", "Tokyo Tower", "Sensoji Temple", "Imperial Palace", "Akihabara"],
      travelers: 15600,
      packages: 38
    },
    {
      id: 4,
      name: "Santorini",
      country: "Greece",
      continent: "europe",
      description: "Stunning volcanic island with white-washed buildings and breathtaking sunsets. Perfect for romantic getaways and luxury travel.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      bestTime: "June - September",
      priceRange: "$$$",
      attractions: ["Oia Sunset", "Red Beach", "Ancient Thera", "Wine Tours", "Caldera Views"],
      isFeatured: true,
      travelers: 9800,
      packages: 28
    },
    {
      id: 5,
      name: "New York",
      country: "USA",
      continent: "north america",
      description: "The city that never sleeps, offering endless entertainment and cultural experiences. From Broadway shows to iconic landmarks.",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      bestTime: "April - June",
      priceRange: "$$$$",
      attractions: ["Statue of Liberty", "Central Park", "Times Square", "Broadway", "Empire State"],
      travelers: 22500,
      packages: 75
    },
    {
      id: 6,
      name: "Sydney",
      country: "Australia",
      continent: "oceania",
      description: "Vibrant harbor city known for its iconic opera house and stunning beaches. Perfect blend of urban sophistication and natural beauty.",
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      bestTime: "September - November",
      priceRange: "$$$",
      attractions: ["Opera House", "Harbour Bridge", "Bondi Beach", "Blue Mountains", "Taronga Zoo"],
      travelers: 11200,
      packages: 32
    },
    {
      id: 7,
      name: "Cape Town",
      country: "South Africa",
      continent: "africa",
      description: "Where mountains meet the sea, offering diverse landscapes and rich culture. Experience wildlife, wine, and breathtaking scenery.",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      bestTime: "November - February",
      priceRange: "$$",
      attractions: ["Table Mountain", "Robben Island", "Wine Lands", "Penguin Beach", "Cape Point"],
      isFeatured: true,
      travelers: 8600,
      packages: 24
    },
    {
      id: 8,
      name: "Rio de Janeiro",
      country: "Brazil",
      continent: "south america",
      description: "Vibrant city known for its carnival, samba, bossa nova, and balneario beaches. Experience the energy of Brazilian culture.",
      image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      bestTime: "December - March",
      priceRange: "$$",
      attractions: ["Christ the Redeemer", "Copacabana", "Sugarloaf", "Carnival", "Selaron Steps"],
      travelers: 7400,
      packages: 19
    },
    {
      id: 9,
      name: "Dubai",
      country: "UAE",
      continent: "asia",
      description: "Ultra-modern city in the desert known for luxury shopping and futuristic architecture. Experience unparalleled luxury and innovation.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      bestTime: "November - March",
      priceRange: "$$$$",
      attractions: ["Burj Khalifa", "Palm Jumeirah", "Desert Safari", "Dubai Mall", "Miracle Garden"],
      travelers: 16800,
      packages: 41
    },
    {
      id: 10,
      name: "Barcelona",
      country: "Spain",
      continent: "europe",
      description: "Cosmopolitan city with unique architecture, vibrant culture, and Mediterranean beaches. Experience Gaudí's masterpieces.",
      image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      bestTime: "May - June",
      priceRange: "$$",
      attractions: ["Sagrada Familia", "Park Güell", "Gothic Quarter", "La Rambla", "Camp Nou"],
      travelers: 13400,
      packages: 36
    },
    {
      id: 11,
      name: "Queenstown",
      country: "New Zealand",
      continent: "oceania",
      description: "Adventure capital of the world surrounded by spectacular mountains and lakes. Perfect for thrill-seekers and nature lovers.",
      image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      bestTime: "December - February",
      priceRange: "$$$",
      attractions: ["Bungee Jumping", "Skiing", "Milford Sound", "Wine Tours", "Jet Boating"],
      travelers: 8900,
      packages: 22
    },
    {
      id: 12,
      name: "Machu Picchu",
      country: "Peru",
      continent: "south america",
      description: "Ancient Incan city set high in the Andes Mountains, a UNESCO World Heritage site. Experience mystical ruins and breathtaking views.",
      image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      bestTime: "May - September",
      priceRange: "$$",
      attractions: ["Inca Trail", "Sacred Valley", "Huayna Picchu", "Sun Gate", "Machu Picchu"],
      travelers: 10200,
      packages: 18
    }
  ];

  const continents = [
    { id: 'all', name: 'All Destinations', icon: '🌍', count: destinations.length },
    { id: 'asia', name: 'Asia', icon: '🗾', count: destinations.filter(d => d.continent === 'asia').length },
    { id: 'europe', name: 'Europe', icon: '🏰', count: destinations.filter(d => d.continent === 'europe').length },
    { id: 'north america', name: 'North America', icon: '🗽', count: destinations.filter(d => d.continent === 'north america').length },
    { id: 'south america', name: 'South America', icon: '🌋', count: destinations.filter(d => d.continent === 'south america').length },
    { id: 'africa', name: 'Africa', icon: '🦁', count: destinations.filter(d => d.continent === 'africa').length },
    { id: 'oceania', name: 'Oceania', icon: '🐨', count: destinations.filter(d => d.continent === 'oceania').length }
  ];

  // Memoized filtering and sorting
  const processedDestinations = useMemo(() => {
    let result = [...destinations];
    
    if (selectedContinent !== 'all') {
      result = result.filter(dest => dest.continent === selectedContinent);
    }
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(dest => 
        dest.name.toLowerCase().includes(term) ||
        dest.country.toLowerCase().includes(term) ||
        dest.description.toLowerCase().includes(term) ||
        dest.attractions.some(attr => attr.toLowerCase().includes(term))
      );
    }
    
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'travelers':
        result.sort((a, b) => b.travelers - a.travelers);
        break;
      case 'price-low':
        result.sort((a, b) => a.priceRange.length - b.priceRange.length);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceRange.length - a.priceRange.length);
        break;
      default:
        result.sort((a, b) => b.travelers - a.travelers);
    }
    
    return result;
  }, [selectedContinent, searchTerm, sortBy]);

  // Load destinations with smooth transition
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setFilteredDestinations(processedDestinations);
      setIsLoading(false);
      setVisibleCount(9);
    }, 600);
    
    return () => clearTimeout(timer);
  }, [processedDestinations]);

  const handleImageError = (id: number) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  const getImageUrl = (destination: Destination) => {
    if (imageErrors[destination.id]) {
      // Fallback placeholder image
      return `https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
    }
    return destination.image;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const getPriceRangeColor = (range: string) => {
    switch (range) {
      case '$': return 'text-green-600 bg-green-50';
      case '$$': return 'text-yellow-600 bg-yellow-50';
      case '$$$': return 'text-orange-600 bg-orange-50';
      case '$$$$': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const visibleDestinations = filteredDestinations.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#E7E6E6]">
      {/* Enhanced Header */}
     

      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-[#05073C] via-[#0A0F5C] to-[#1A1F7A] text-white py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 -left-10 w-80 h-80 bg-[#EB662B] rounded-full opacity-10 blur-3xl animate-float"></div>
          <div className="absolute bottom-1/3 -right-10 w-96 h-96 bg-[#FF9B63] rounded-full opacity-5 blur-3xl animate-float delay-1000"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 mb-8">
            <span className="text-[#E7E6E6] font-semibold text-sm">🌟 {destinations.length}+ Premium Destinations</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            Discover Your
            <span className="block bg-gradient-to-r from-[#EB662B] via-[#FF9B63] to-[#EB662B] bg-clip-text text-transparent animate-gradient mt-4">
              Next Adventure
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-[#E7E6E6] max-w-3xl mx-auto mb-12 leading-relaxed">
            Explore handpicked destinations around the globe and create memories that last a lifetime
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-12 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{formatNumber(destinations.reduce((acc, curr) => acc + curr.travelers, 0))}+</div>
              <div className="text-[#E7E6E6] text-sm">Happy Travelers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{destinations.length}+</div>
              <div className="text-[#E7E6E6] text-sm">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{destinations.reduce((acc, curr) => acc + curr.packages, 0)}+</div>
              <div className="text-[#E7E6E6] text-sm">Travel Packages</div>
            </div>
          </div>
        </div>
      </section>

      {/* Fixed Sticky Filters Section */}
      <section className="sticky top-16 z-40 bg-white shadow-lg transition-all duration-300">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Continent Filters */}
            <div className="flex flex-wrap justify-center gap-3 flex-1">
              {continents.map(continent => (
                <button
                  key={continent.id}
                  onClick={() => setSelectedContinent(continent.id)}
                  className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 relative group ${
                    selectedContinent === continent.id 
                      ? 'bg-[#EB662B] text-white shadow-lg' 
                      : 'bg-[#E7E6E6] text-[#05073C] hover:bg-[#d4d3d3]'
                  }`}
                >
                  <span className="text-lg">{continent.icon}</span>
                  <span>{continent.name}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    selectedContinent === continent.id ? 'bg-white/20' : 'bg-black/10'
                  }`}>
                    {continent.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search destinations..." 
                  className="pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent shadow-sm w-64"
                />
              </div>
              
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent shadow-sm"
              >
                <option value="popularity">Sort by: Popularity</option>
                <option value="rating">Sort by: Rating</option>
                <option value="travelers">Sort by: Travelers</option>
                <option value="price-low">Sort by: Price: Low to High</option>
                <option value="price-high">Sort by: Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Results Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-[#05073C] mb-3">
                {selectedContinent === 'all' 
                  ? 'All Destinations' 
                  : continents.find(c => c.id === selectedContinent)?.name}
              </h2>
              <p className="text-gray-600 text-lg">
                {isLoading ? 'Loading...' : `${filteredDestinations.length} destinations found`}
              </p>
            </div>
            
            <div className="mt-4 md:mt-0">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Showing {Math.min(visibleCount, filteredDestinations.length)} of {filteredDestinations.length}</span>
              </div>
            </div>
          </div>

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg animate-pulse">
                  <div className="h-56 bg-gray-300 rounded-t-2xl"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-300 rounded w-full"></div>
                    <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                    <div className="h-10 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Results State */}
          {!isLoading && filteredDestinations.length === 0 && (
            <div className="text-center py-20">
              <div className="text-8xl mb-6">🌍</div>
              <h3 className="text-3xl font-bold text-[#05073C] mb-4">No destinations found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-8 text-lg">
                Try adjusting your search criteria or browse all destinations
              </p>
              <button 
                onClick={() => {
                  setSelectedContinent('all');
                  setSearchTerm('');
                }}
                className="bg-[#EB662B] hover:bg-[#d4551f] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Show All Destinations
              </button>
            </div>
          )}

          {/* Enhanced Destinations Grid */}
          {!isLoading && filteredDestinations.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleDestinations.map((destination, index) => (
                  <div 
                    key={destination.id} 
                    className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={getImageUrl(destination)}
                        alt={destination.name}
                        className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={() => handleImageError(destination.id)}
                        loading="lazy"
                      />
                      
                      {/* Featured Badge */}
                      {destination.isFeatured && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-[#EB662B] to-[#FF9B63] text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                          ⭐ Featured
                        </div>
                      )}
                      
                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                        <span className="text-[#EB662B] font-bold">★</span> {destination.rating}
                      </div>
                      
                      {/* Continent Badge */}
                      <div className="absolute bottom-4 left-4 bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {continents.find(c => c.id === destination.continent)?.icon}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-[#05073C] group-hover:text-[#EB662B] transition-colors duration-300">
                            {destination.name}
                          </h3>
                          <p className="text-gray-600 flex items-center mt-1">
                            <svg className="w-4 h-4 mr-1 text-[#EB662B]" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {destination.country}
                          </p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriceRangeColor(destination.priceRange)}`}>
                          {destination.priceRange}
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">{destination.description}</p>
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-[#EB662B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                          </svg>
                          {formatNumber(destination.travelers)} travelers
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-1 text-[#EB662B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Best: {destination.bestTime}
                        </div>
                      </div>
                      
                      {/* Popular Attractions */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-[#05073C] mb-3 text-sm">Top Attractions:</h4>
                        <div className="flex flex-wrap gap-2">
                          {destination.attractions.slice(0, 3).map((attraction, index) => (
                            <span key={index} className="bg-[#E7E6E6] text-[#05073C] px-3 py-1 rounded-full text-xs transition-colors hover:bg-[#EB662B] hover:text-white cursor-pointer">
                              {attraction}
                            </span>
                          ))}
                          {destination.attractions.length > 3 && (
                            <span className="bg-[#E7E6E6] text-[#05073C] px-3 py-1 rounded-full text-xs">
                              +{destination.attractions.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <button className="text-[#EB662B] hover:text-[#d4551f] font-semibold text-sm flex items-center transition-all duration-300 group">
                          {destination.packages} packages
                          <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                        <button className="bg-[#EB662B] hover:bg-[#d4551f] text-white px-6 py-2 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 shadow-lg">
                          Explore Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {visibleCount < filteredDestinations.length && (
                <div className="text-center mt-16">
                  <button 
                    onClick={loadMore}
                    className="bg-white hover:bg-[#E7E6E6] text-[#05073C] border-2 border-gray-300 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                  >
                    Load More Destinations ({filteredDestinations.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#05073C] via-[#0A0F5C] to-[#1A1F7A] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore These Amazing Destinations?</h2>
          <p className="text-xl text-[#E7E6E6] max-w-2xl mx-auto mb-12 leading-relaxed">
            Let our travel experts help you plan the perfect trip to your dream destination with personalized recommendations
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-[#EB662B] hover:bg-[#d4551f] text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-3">
              <span>Get Custom Quote</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#05073C] text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3">
              <span>Speak with Expert</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      

      {/* Add custom animations */}
    
    </div>
  );
};

export default DestinationsPage;