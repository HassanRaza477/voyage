'use client';
import { useState, useEffect } from 'react';

interface Package {
  id: number;
  title: string;
  destination: string;
  description: string;
  duration: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  features: string[];
  discount?: number;
  category: string;
}

const TravelPackagesPage = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredPackages, setFilteredPackages] = useState<Package[]>([]);

  const packages: Package[] = [
    {
      id: 1,
      title: "Tropical Paradise Getaway",
      destination: "Bali, Indonesia",
      description: "Experience the ultimate tropical escape with pristine beaches, lush landscapes, and vibrant culture.",
      duration: "7 Days / 6 Nights",
      price: 899,
      originalPrice: 1199,
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      features: ["5-Star Resort", "Airport Transfers", "Daily Breakfast", "Spa Treatment", "Snorkeling Trip"],
      discount: 25,
      category: "beach"
    },
    {
      id: 2,
      title: "European Adventure",
      destination: "Paris & Rome",
      description: "Discover the romance of Paris and the ancient wonders of Rome in one unforgettable journey.",
      duration: "10 Days / 9 Nights",
      price: 1499,
      originalPrice: 1799,
      image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      features: ["4-Star Hotels", "Guided Tours", "Breakfast Included", "Eiffel Tower Visit", "Colosseum Tour"],
      discount: 17,
      category: "cultural"
    },
    {
      id: 3,
      title: "Mountain Retreat",
      destination: "Swiss Alps",
      description: "Escape to the breathtaking Swiss Alps for hiking, relaxation, and stunning mountain views.",
      duration: "5 Days / 4 Nights",
      price: 1299,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      features: ["Luxury Chalet", "All Meals", "Ski Pass", "Spa Access", "Mountain Guide"],
      category: "mountain"
    },
    {
      id: 4,
      title: "Cultural Exploration",
      destination: "Japan",
      description: "Immerse yourself in Japanese culture from ancient temples to modern cityscapes.",
      duration: "12 Days / 11 Nights",
      price: 2199,
      originalPrice: 2599,
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      features: ["Traditional Ryokan", "Bullet Train", "Tea Ceremony", "Tokyo & Kyoto", "Guided Temples"],
      discount: 15,
      category: "cultural"
    },
    {
      id: 5,
      title: "Desert Safari",
      destination: "Dubai, UAE",
      description: "Experience the luxury and adventure of Dubai with desert safaris and iconic landmarks.",
      duration: "6 Days / 5 Nights",
      price: 1099,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.5,
      features: ["5-Star Hotel", "Desert Safari", "Burj Khalifa Visit", "Dhow Cruise", "Shopping Tour"],
      category: "adventure"
    },
    {
      id: 6,
      title: "Island Hopping",
      destination: "Greek Islands",
      description: "Sail through the stunning Greek islands with crystal waters and white-washed villages.",
      duration: "8 Days / 7 Nights",
      price: 1699,
      originalPrice: 1999,
      image: "https://images.unsplash.com/photo-1536152470836-b943b246224c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      features: ["Luxury Yacht", "All Meals", "Santorini & Mykonos", "Wine Tasting", "Beach Clubs"],
      discount: 15,
      category: "luxury"
    },
    {
      id: 7,
      title: "African Safari",
      destination: "Serengeti, Tanzania",
      description: "Witness the great migration and experience wildlife like never before.",
      duration: "9 Days / 8 Nights",
      price: 2499,
      originalPrice: 2999,
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      features: ["Luxury Lodge", "Game Drives", "Expert Guide", "All Meals", "Hot Air Balloon"],
      discount: 17,
      category: "adventure"
    },
    {
      id: 8,
      title: "Caribbean Cruise",
      destination: "Caribbean Islands",
      description: "Sail through turquoise waters and visit multiple paradise islands in one trip.",
      duration: "10 Days / 9 Nights",
      price: 1899,
      originalPrice: 2299,
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      features: ["Luxury Cruise", "All-Inclusive", "Multiple Islands", "Gourmet Dining", "Entertainment"],
      discount: 17,
      category: "luxury"
    },
    {
      id: 9,
      title: "Northern Lights Adventure",
      destination: "Iceland",
      description: "Chase the magical aurora borealis in the land of fire and ice.",
      duration: "6 Days / 5 Nights",
      price: 1599,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      features: ["Aurora Viewing", "Blue Lagoon", "Golden Circle", "Northern Hotels", "Expert Guide"],
      category: "adventure"
    }
  ];

  const filters = [
    { id: 'all', name: 'All Packages' },
    { id: 'beach', name: 'Beach' },
    { id: 'mountain', name: 'Mountain' },
    { id: 'cultural', name: 'Cultural' },
    { id: 'adventure', name: 'Adventure' },
    { id: 'luxury', name: 'Luxury' }
  ];

  // Filter packages based on selected filter and search term
  useEffect(() => {
    let result = packages;

    // Apply category filter
    if (selectedFilter !== 'all') {
      result = result.filter(pkg => pkg.category === selectedFilter);
    }

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(pkg =>
        pkg.title.toLowerCase().includes(term) ||
        pkg.destination.toLowerCase().includes(term) ||
        pkg.description.toLowerCase().includes(term) ||
        pkg.features.some(feature => feature.toLowerCase().includes(term))
      );
    }

    setFilteredPackages(result);
  }, [selectedFilter, searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is already handled by the useEffect
  };

  return (
    <div className="min-h-screen bg-[#E7E6E6]">


      {/* Enhanced Hero Section */}
      {/* Enhanced Hero Section with Corrected Colors */}
      <section className="relative bg-gradient-to-br from-[#05073C] via-[#1a1f5c] to-[#EB662B] text-white py-16 md:py-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Floating Shapes */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-[#EB662B] rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-[#EB662B] rounded-full opacity-5 animate-float delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-[#EB662B] rounded-full opacity-10 animate-float delay-2000"></div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(#EB662B 1px, transparent 1px),
                            linear-gradient(90deg, #EB662B 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Premium Badge */}
            <div className="inline-flex items-center bg-[#EB662B] bg-opacity-15 border border-[#EB662B] border-opacity-40 rounded-full px-5 py-2.5 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#EB662B] rounded-full mr-3 animate-pulse"></span>
              <span className="text-sm font-semibold text-white">🚀 Premium Travel Experiences</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Discover
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#EB662B] to-[#FF9B63] mt-2">
                Your Journey
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-[#E7E6E6] mb-10 max-w-3xl mx-auto leading-relaxed font-light">
              Curated travel packages designed to create
              <span className="text-[#EB662B] font-semibold mx-1">lifelong memories</span>
              and unforgettable adventures
            </p>

            {/* Success Metrics */}
            <div className="flex flex-wrap justify-center gap-10 mb-12">
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">50K+</div>
                <div className="text-[#E7E6E6] text-sm font-medium">Happy Travelers</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
                <div className="text-[#E7E6E6] text-sm font-medium">Destinations</div>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">4.9★</div>
                <div className="text-[#E7E6E6] text-sm font-medium">Customer Rating</div>
              </div>
            </div>

            {/* Enhanced Search Section */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-1 border border-white/20 shadow-2xl">
                <form onSubmit={handleSearch} className="relative">
                  <div className="flex items-center">
                    <div className="flex-1 relative">
                      <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Where do you want to go? Try 'Bali beaches' or 'Paris romance'..."
                        className="w-full h-16 pl-12 pr-4 bg-transparent border-none text-white placeholder-gray-300 focus:outline-none focus:ring-0 text-lg"
                      />
                    </div>
                    <button
                      type="submit"
                      className="ml-2 bg-gradient-to-r from-[#EB662B] to-[#FF824D] text-white px-8 h-16 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 min-w-[140px] justify-center"
                    >
                      <span className="text-base">Search</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>

              {/* Quick Search Suggestions */}
              <div className="mt-6">
                <p className="text-[#E7E6E6] text-sm mb-4 font-medium">Popular searches:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    { label: '🏝️ Bali Vacation', term: 'Bali' },
                    { label: '🗼 Paris Tour', term: 'Paris' },
                    { label: '🗻 Mountain Trek', term: 'mountain' },
                    { label: '🏖️ Beach Resort', term: 'beach' },
                    { label: '🎯 Adventure', term: 'adventure' },
                    { label: '💎 Luxury', term: 'luxury' }
                  ].map((item) => (
                    <button
                      key={item.term}
                      type="button"
                      onClick={() => setSearchTerm(item.term)}
                      className="px-4 py-2.5 bg-white/5 backdrop-blur-sm rounded-xl text-sm text-[#E7E6E6] hover:bg-[#EB662B] hover:text-white transition-all duration-300 border border-white/10 hover:border-[#EB662B] hover:shadow-lg transform hover:scale-105"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-3 text-[#E7E6E6] group cursor-pointer">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-sm font-medium group-hover:text-white transition-colors">Best Price Guarantee</span>
              </div>
              <div className="flex items-center space-x-3 text-[#E7E6E6] group cursor-pointer">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-1" />
                  </svg>
                </div>
                <span className="text-sm font-medium group-hover:text-white transition-colors">24/7 Support</span>
              </div>
              <div className="flex items-center space-x-3 text-[#E7E6E6] group cursor-pointer">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm font-medium group-hover:text-white transition-colors">Flexible Booking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-[#E7E6E6] text-sm font-medium">Explore More</span>
            <div className="w-6 h-10 border-2 border-[#EB662B] border-opacity-50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[#EB662B] rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Add custom animation in your global CSS or style tag */}
      
      {/* Filters */}
      <section className="py-6 bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full font-medium transition transform hover:scale-105 ${selectedFilter === filter.id
                    ? 'bg-[#EB662B] text-white shadow-md'
                    : 'bg-[#E7E6E6] text-[#05073C] hover:bg-[#d4d3d3]'
                  }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredPackages.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-[#05073C] mb-4">No packages found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#05073C]">
                  {selectedFilter === 'all' ? 'All Packages' : filters.find(f => f.id === selectedFilter)?.name}
                  <span className="text-gray-500 text-lg ml-2">({filteredPackages.length} packages)</span>
                </h2>
                <div className="text-sm text-gray-600">
                  Sorted by: <span className="font-semibold text-[#05073C]">Popularity</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPackages.map(pkg => (
                  <div key={pkg.id} className="bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {pkg.discount && (
                        <div className="absolute top-4 right-4 bg-[#EB662B] text-white px-3 py-1 rounded-full font-bold shadow-lg">
                          {pkg.discount}% OFF
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4 bg-[#05073C] bg-opacity-80 text-white px-3 py-1 rounded-full text-sm">
                        {pkg.duration}
                      </div>
                      <div className="absolute bottom-4 right-4 flex items-center bg-black/70 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-[#EB662B] font-bold mr-1">★</span>
                        <span>{pkg.rating}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-[#05073C] group-hover:text-[#EB662B] transition-colors">{pkg.title}</h3>
                      </div>

                      <p className="text-[#05073C] mb-3 flex items-center">
                        <svg className="w-4 h-4 mr-1 text-[#EB662B]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        {pkg.destination}
                      </p>

                      <p className="text-gray-600 mb-4 line-clamp-2">{pkg.description}</p>

                      <div className="mb-4">
                        <h4 className="font-semibold text-[#05073C] mb-2">Included:</h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.features.slice(0, 3).map((feature, index) => (
                            <span key={index} className="bg-[#E7E6E6] text-[#05073C] px-3 py-1 rounded-full text-sm">
                              {feature}
                            </span>
                          ))}
                          {pkg.features.length > 3 && (
                            <span className="bg-[#E7E6E6] text-[#05073C] px-3 py-1 rounded-full text-sm">
                              +{pkg.features.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                        <div>
                          <div className="flex items-center">
                            <span className="text-2xl font-bold text-[#05073C]">${pkg.price}</span>
                            {pkg.originalPrice && (
                              <span className="ml-2 text-gray-500 line-through">${pkg.originalPrice}</span>
                            )}
                          </div>
                          <span className="text-gray-500 text-sm">per person</span>
                        </div>
                        <button className="bg-[#EB662B] hover:bg-[#d4551f] text-white px-6 py-2 rounded-lg font-semibold transition transform hover:scale-105">
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#05073C] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#05073C] to-[#0a0f5c] opacity-90"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl max-w-2xl mx-auto mb-8">
            Our travel experts can create a custom itinerary just for you
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-[#EB662B] hover:bg-[#d4551f] text-white px-8 py-3 rounded-lg font-semibold text-lg transition transform hover:scale-105 shadow-lg">
              Contact Our Experts
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#05073C] text-white px-8 py-3 rounded-lg font-semibold text-lg transition transform hover:scale-105">
              Call Us: +1 (800) TRAVEL
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TravelPackagesPage;