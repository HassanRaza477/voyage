'use client'
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, Star, MapPin, Phone, ShoppingCart, User, X } from 'lucide-react';
import { Hotel, FilterOptions, BookingData } from '@/types';
import HotelCard from '@/components/HotelCard';
import FilterSidebar from '@/components/FilterSidebar';
import HotelDetailsModal from '@/components/HotelDetailsModal';
import BookingModal from '@/components/BookingModal';

// SearchParams se bachne ke liye alag component
const HotelContent = () => {
  const searchParams = useSearchParams();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    country: 'all',
    city: 'all',
    priceRange: [0, 2000],
    category: 'all',
    rating: 0
  });
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [pendingAction, setPendingAction] = useState<{ type: 'booking' | 'addToCart', hotel: Hotel } | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [bookingCartCount, setBookingCartCount] = useState(0);

  // Client-side check for hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load user and hotels from localStorage on component mount
  useEffect(() => {
    const internationalHotels: Hotel[] = [
      {
        id: 13,
        name: "Burj Al Arab Jumeirah",
        city: "Dubai",
        COUNTRY: "UAE",
        description: "The world's most luxurious hotel, featuring stunning sail-shaped architecture, private butler service, and breathtaking views of the Arabian Gulf.",
        price: 1800,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&w=1000&q=80",
        amenities: ["Private Beach", "Infinity Pools", "Helipad", "Luxury Spa", "9 Restaurants", "Butler Service"],
        address: "Jumeirah Street, Dubai, UAE",
        phone: "+971 4 301 7777",
        category: "luxury"
      },
      {
        id: 14,
        name: "Atlantis The Palm",
        city: "Dubai",
        COUNTRY: "UAE",
        description: "Iconic resort located on Palm Jumeirah, featuring underwater suites, aquaventure waterpark, and incredible marine experiences.",
        price: 450,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&w=1000&q=80",
        amenities: ["Waterpark", "Aquarium", "Private Beach", "Marine Experiences", "Multiple Pools", "Kids Club"],
        address: "Palm Jumeirah, Dubai, UAE",
        phone: "+971 4 426 0000",
        category: "resort"
      },
      {
        id: 1,
        name: "Serena Hotel Islamabad",
        city: "Islamabad",
        COUNTRY: "Pakistan",
        description: "A 5-star luxury hotel featuring Islamic architecture, premium suites, fine dining, lush gardens, and top-notch security.",
        price: 220,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
        amenities: ["Spa", "Pool", "Gym", "Fine Dining", "Business Center", "24/7 Security"],
        address: "Khayaban-e-Suharwardy, Islamabad, Pakistan",
        phone: "+92 51 111 133 133",
        category: "luxury"
      },
    ];

    setHotels(internationalHotels);
    setFilteredHotels(internationalHotels);

    // Load user from localStorage - only on client side
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (error) {
          console.error('Error parsing user data:', error);
          localStorage.removeItem('user');
        }
      }

      // Load booking cart count
      updateBookingCartCount();
    }

    // Safe searchParams usage with optional chaining
    const destination = searchParams?.get('destination');
    if (destination) {
      setSearchTerm(destination);
    }
  }, [searchParams]);

  // Update booking cart count
  const updateBookingCartCount = () => {
    if (typeof window !== 'undefined') {
      try {
        const bookings = JSON.parse(localStorage.getItem('bookingCart') || '[]');
        setBookingCartCount(bookings.length);
      } catch (error) {
        console.error('Error getting booking count:', error);
        setBookingCartCount(0);
      }
    }
  };

  // Apply filters
  useEffect(() => {
    let result = hotels;

    if (filters.country !== 'all') {
      result = result.filter(hotel => hotel.COUNTRY === filters.country);
    }

    if (filters.city !== 'all') {
      result = result.filter(hotel => hotel.city === filters.city);
    }

    if (filters.category !== 'all') {
      result = result.filter(hotel => hotel.category === filters.category);
    }

    result = result.filter(hotel =>
      hotel.price >= filters.priceRange[0] && hotel.price <= filters.priceRange[1]
    );

    if (filters.rating > 0) {
      result = result.filter(hotel => hotel.rating >= filters.rating);
    }

    if (searchTerm) {
      result = result.filter(hotel =>
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.COUNTRY.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredHotels(result);
  }, [filters, hotels, searchTerm]);

  // Check if user is logged in
  const checkUserAuth = () => {
    if (typeof window === 'undefined') return false;
    
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        return true;
      } catch (error) {
        console.error('Error parsing user data:', error);
        return false;
      }
    }
    return false;
  };

  // Add hotel to booking cart with authentication check
  const handleAddToBooking = (hotel: Hotel) => {
    if (!checkUserAuth()) {
      setPendingAction({ type: 'addToCart', hotel });
      setShowLoginPrompt(true);
      return;
    }

    addHotelToBookingCart(hotel);
  };

  // Actual function to add hotel to booking cart
  const addHotelToBookingCart = (hotel: Hotel) => {
    try {
      const existingBookings = JSON.parse(localStorage.getItem('bookingCart') || '[]');

      // Check if hotel already exists in cart
      const exists = existingBookings.find((item: Hotel) => item.id === hotel.id);
      if (!exists) {
        const hotelWithBookingInfo = {
          ...hotel,
          bookingDate: new Date().toISOString(),
          bookingId: `BK${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        };
        
        const updatedBookings = [...existingBookings, hotelWithBookingInfo];
        localStorage.setItem('bookingCart', JSON.stringify(updatedBookings));

        // Update cart count
        updateBookingCartCount();

        // Show notification
        setShowCartNotification(true);
        setTimeout(() => setShowCartNotification(false), 3000);
      }
    } catch (error) {
      console.error('Error adding to booking cart:', error);
    }
  };

  // Handle Book Now with authentication check
  const handleBookNow = (hotel: Hotel) => {
    if (!checkUserAuth()) {
      setPendingAction({ type: 'booking', hotel });
      setShowLoginPrompt(true);
      return;
    }
    setSelectedHotel(hotel);
    setIsBookingModalOpen(true);
  };

  // Handle login success
  const handleLoginSuccess = () => {
    setShowLoginPrompt(false);
    if (pendingAction) {
      if (pendingAction.type === 'addToCart') {
        addHotelToBookingCart(pendingAction.hotel);
      } else if (pendingAction.type === 'booking') {
        setSelectedHotel(pendingAction.hotel);
        setIsBookingModalOpen(true);
      }
      setPendingAction(null);
    }
  };

  const handleViewDetails = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setIsDetailsModalOpen(true);
  };

  const handleBookingSubmit = (bookingData: BookingData) => {
    console.log('Booking submitted:', bookingData);
    setIsBookingModalOpen(false);
  };

  const handleBookingSuccess = (bookingData: BookingData) => {
    setIsBookingModalOpen(false);

    // Create URL parameters for success page
    const params = new URLSearchParams({
      hotelName: bookingData.hotel.name,
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
      guests: bookingData.guests.toString(),
      totalPrice: bookingData.totalPrice.toFixed(2),
      bookingId: `BK${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });

    window.location.href = `/booking-success?${params.toString()}`;
  };

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const handleLoginRedirect = () => {
    setShowLoginPrompt(false);
    window.location.href = '/register';
  };

  const handleCloseLoginPrompt = () => {
    setShowLoginPrompt(false);
    setPendingAction(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  const countries = ['all', ...new Set(hotels.map(hotel => hotel.COUNTRY))];
  const cities = ['all', ...new Set(hotels.map(hotel => hotel.city))];

  // Agar client-side nahi hai to loading show karo
  if (!isClient) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#EB662B] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Booking Cart */}
     

      {/* Hero Section */}
      <section className="relative h-screen min-h-[900px] bg-gradient-to-br from-[#05073C] via-[#1a1f5c] to-[#EB662B] text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#EB662B] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#05073C] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-4 h-4 bg-[#EB662B] rounded-full"></div>
        </div>
        <div className="absolute top-40 right-20 animate-float animation-delay-1000">
          <div className="w-6 h-6 bg-white rounded-full opacity-30"></div>
        </div>
        <div className="absolute bottom-40 left-20 animate-float animation-delay-2000">
          <div className="w-3 h-3 bg-[#EB662B] rounded-full"></div>
        </div>

        <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 animate-fade-in">
            <div className="w-2 h-2 bg-[#EB662B] rounded-full mr-3 animate-pulse"></div>
            <span className="text-sm font-semibold">Discover Luxury Worldwide</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-slide-up">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              World's Finest
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#EB662B] to-orange-400">
              Hotels & Resorts
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl mb-12 max-w-3xl leading-relaxed animate-slide-up animation-delay-300 text-gray-200">
            Experience unparalleled luxury in the world's most breathtaking destinations.
            From city skylines to tropical paradises, your perfect stay awaits.
          </p>

          {/* Enhanced Search Bar */}
          <div className="w-full max-w-4xl animate-slide-up animation-delay-500 mb-16">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
                {/* Search Input */}
                <div className="flex-1 flex items-center space-x-3 bg-white rounded-xl p-4 shadow-lg">
                  <Search className="text-gray-400 flex-shrink-0" size={24} />
                  <input
                    type="text"
                    placeholder="Search by hotel name, destination, or experience..."
                    className="flex-1 text-gray-800 text-lg outline-none placeholder-gray-500 bg-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Quick Filters */}
                <div className="flex items-center space-x-2">
                  <select 
                    className="bg-white text-gray-800 px-4 py-3 rounded-xl font-medium outline-none focus:ring-2 focus:ring-[#EB662B] border-none shadow-lg"
                    value={filters.country}
                    onChange={(e) => setFilters({...filters, country: e.target.value})}
                  >
                    <option value="all">Any Country</option>
                    {countries.filter(c => c !== 'all').map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>

                  <select 
                    className="bg-white text-gray-800 px-4 py-3 rounded-xl font-medium outline-none focus:ring-2 focus:ring-[#EB662B] border-none shadow-lg"
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                  >
                    <option value="all">Any Type</option>
                    <option value="luxury">Luxury</option>
                    <option value="resort">Resort</option>
                    <option value="boutique">Boutique</option>
                    <option value="business">Business</option>
                  </select>
                </div>

                {/* Search Button */}
                <button 
                  className="bg-[#EB662B] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2 min-w-[140px] justify-center"
                >
                  <Search size={20} />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8 animate-fade-in animation-delay-700">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-gray-300">Luxury Hotels</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-gray-300">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">1M+</div>
              <div className="text-gray-300">Happy Guests</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-gray-300">Support</div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 animate-fade-in animation-delay-900">
            <p className="text-gray-300 mb-4">Trusted by luxury travelers worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
              <div className="text-lg font-semibold">⭐ 4.8/5 Rating</div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="text-lg font-semibold">🏆 Award Winning</div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="text-lg font-semibold">🌍 Global Presence</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center space-y-2">
              <span className="text-sm text-gray-300">Scroll to Explore</span>
              <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className="lg:w-1/4">
            <FilterSidebar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              isOpen={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
              countries={countries}
              cities={cities}
            />
          </div>

          {/* Hotels Grid */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-[#05073C]">
                Luxury Hotels {filters.country !== 'all' && `in ${filters.country}`}
              </h2>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">{filteredHotels.length} hotels found</span>
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="lg:hidden flex items-center space-x-2 bg-[#05073C] text-white px-4 py-2 rounded-lg"
                >
                  <Filter size={20} />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredHotels.map(hotel => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  onViewDetails={handleViewDetails}
                  onBookNow={handleBookNow}
                  onAddToBooking={() => handleAddToBooking(hotel)}
                />
              ))}
            </div>

            {filteredHotels.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No hotels match your filters. Try adjusting your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full mx-auto shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Login Required</h3>
              <button
                onClick={handleCloseLoginPrompt}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4">
                <User className="text-orange-600" size={32} />
              </div>
              
              <h4 className="text-lg font-semibold text-center text-gray-900 mb-2">
                Please Login to Continue
              </h4>
              
              <p className="text-gray-600 text-center mb-6">
                {pendingAction?.type === 'addToCart' 
                  ? 'You need to login to add hotels to your booking cart.' 
                  : 'You need to login to make hotel bookings.'}
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleLoginRedirect}
                  className="w-full bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
                >
                  Login / Register
                </button>
                
                <button
                  onClick={handleCloseLoginPrompt}
                  className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Maybe Later
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                Don't have an account? Registration takes less than a minute.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-up z-50">
          <div className="flex items-center space-x-2">
            <ShoppingCart size={20} />
            <span>Hotel added to booking cart!</span>
          </div>
        </div>
      )}

      {/* Footer */}
      

      {/* Hotel Details Modal */}
      <HotelDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        hotel={selectedHotel}
        onBookNow={handleBookNow}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        hotel={selectedHotel}
        onSubmit={handleBookingSubmit}
        onBookingSuccess={handleBookingSuccess}
      />
    </div>
  );
};

// Main component with Suspense boundary
const HotelPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#EB662B] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading hotels...</p>
        </div>
      </div>
    }>
      <HotelContent />
    </Suspense>
  );
};

export default HotelPage;