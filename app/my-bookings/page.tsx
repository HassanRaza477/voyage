'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Calendar, MapPin, Star, ArrowLeft, Hotel, CreditCard } from 'lucide-react';

interface Hotel {
  id: number;
  name: string;
  city: string;
  COUNTRY: string;
  description?: string;
  price: number;
  rating?: number;
  image: string;
  amenities?: string[];
  address?: string;
  phone?: string;
  category?: string;
}

const MyBookingPage = () => {
  const [bookingCart, setBookingCart] = useState<Hotel[]>([]);
  const [bookingDetails, setBookingDetails] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  // Client-side detection
  useEffect(() => {
    setIsClient(true);
    // Load booking cart from localStorage only on client side
    const savedCart = JSON.parse(localStorage.getItem('bookingCart') || '[]');
    setBookingCart(savedCart);
  }, []);

  const removeFromCart = (hotelId: number) => {
    const updatedCart = bookingCart.filter(hotel => hotel.id !== hotelId);
    setBookingCart(updatedCart);
    if (typeof window !== 'undefined') {
      localStorage.setItem('bookingCart', JSON.stringify(updatedCart));
    }
  };

  const calculateTotal = () => {
    return bookingCart.reduce((total, hotel) => total + (hotel.price || 0), 0);
  };

  const calculateTaxes = () => {
    return calculateTotal() * 0.1; // 10% tax
  };

  const calculateServiceCharge = () => {
    return calculateTotal() * 0.05; // 5% service charge
  };

  const calculateGrandTotal = () => {
    return calculateTotal() + calculateTaxes() + calculateServiceCharge();
  };

  // Handle proceed to booking
  const handleProceedToBooking = () => {
    // Save booking details to localStorage for the booking page
    const bookingData = {
      cart: bookingCart,
      details: bookingDetails,
      summary: {
        total: calculateTotal(),
        taxes: calculateTaxes(),
        serviceCharge: calculateServiceCharge(),
        grandTotal: calculateGrandTotal()
      }
    };
    
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    
    // Navigate to booking page
    router.push('/booking');
  };

  // Show loading state until client-side rendering is complete
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#05073C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (bookingCart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <Link href="/" className="inline-flex items-center space-x-3 text-[#05073C] mb-8 group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Hotels</span>
          </Link>
          
          <div className="text-center py-16 max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Hotel size={40} className="text-blue-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your booking cart is empty</h2>
            <p className="text-gray-600 mb-8 text-lg">Start exploring our luxury hotels and add them to your booking cart.</p>
            <Link 
              href="/" 
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#05073C] to-[#1a1f5c] text-white px-8 py-4 rounded-xl font-semibold hover:from-[#1a1f5c] hover:to-[#05073C] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Hotel size={20} />
              <span>Browse Luxury Hotels</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Details & Selected Hotels */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <Link href="/" className="inline-flex items-center space-x-3 text-[#05073C] group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-semibold">Back to Hotels</span>
              </Link>
              <div className="text-center lg:text-right">
                <h1 className="text-4xl font-bold text-[#05073C] mb-2">My Booking Cart</h1>
                <p className="text-gray-600">
                  {bookingCart.length} {bookingCart.length === 1 ? 'hotel' : 'hotels'} selected
                </p>
              </div>
            </div>

            {/* Booking Details Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-[#05073C] mb-6 flex items-center space-x-3">
                <Calendar className="text-blue-500" size={24} />
                <span>Booking Details</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={bookingDetails.checkIn}
                    onChange={(e) => setBookingDetails(prev => ({ ...prev, checkIn: e.target.value }))}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={bookingDetails.checkOut}
                    onChange={(e) => setBookingDetails(prev => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    min={bookingDetails.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Guests
                  </label>
                  <select
                    value={bookingDetails.guests}
                    onChange={(e) => setBookingDetails(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Selected Hotels Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-[#05073C] mb-6 flex items-center space-x-3">
                <Hotel className="text-green-500" size={24} />
                <span>Selected Hotels ({bookingCart.length})</span>
              </h2>
              <div className="space-y-6">
                {bookingCart.map(hotel => (
                  <div key={hotel.id} className="flex flex-col md:flex-row gap-6 p-6 border-2 border-gray-100 rounded-xl hover:border-blue-200 transition-all duration-300 bg-gradient-to-r from-white to-gray-50/50">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full md:w-40 h-40 object-cover rounded-xl shadow-md"
                      onError={(e) => {
                        e.currentTarget.src = '/placeholder-hotel.jpg';
                      }}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-[#05073C]">{hotel.name}</h3>
                        <button
                          onClick={() => removeFromCart(hotel.id)}
                          className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-lg"
                          title="Remove from booking"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600 mb-3">
                        <MapPin size={16} />
                        <span className="text-sm font-medium">{hotel.city}, {hotel.COUNTRY}</span>
                      </div>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full">
                          <Star size={14} className="fill-current" />
                          <span className="text-sm font-semibold">{hotel.rating || 'N/A'}</span>
                        </div>
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full capitalize">
                          {hotel.category || 'hotel'}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {hotel.amenities?.slice(0, 4).map((amenity, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                          >
                            {amenity}
                          </span>
                        ))}
                        {(!hotel.amenities || hotel.amenities.length === 0) && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                            Luxury Amenities
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {hotel.description || 'Luxury accommodation with premium amenities.'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-[#05073C] mb-2">
                        ${hotel.price || 0}
                        <span className="text-sm font-normal text-gray-600">/night</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-[#05073C] mb-6 flex items-center space-x-3">
                <CreditCard className="text-green-500" size={24} />
                <span>Booking Summary</span>
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 pb-3 border-b border-gray-200">
                  <span>Hotels ({bookingCart.length})</span>
                  <span className="font-semibold">${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 pb-3 border-b border-gray-200">
                  <span>Taxes & Fees</span>
                  <span className="font-semibold">${calculateTaxes().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 pb-3 border-b border-gray-200">
                  <span>Service Charge</span>
                  <span className="font-semibold">${calculateServiceCharge().toFixed(2)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold text-[#05073C]">
                    <span>Total Amount</span>
                    <span>${calculateGrandTotal().toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Inclusive of all taxes</p>
                </div>
              </div>

              {/* Proceed to Booking Button - Now with onClick handler */}
              <button
                onClick={handleProceedToBooking}
                className="w-full bg-gradient-to-r from-[#EB662B] to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-[#EB662B] transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:scale-[1.02] mb-4"
              >
                Proceed to Booking
              </button>

              <div className="text-center">
                <Link 
                  href="/" 
                  className="text-[#05073C] hover:text-[#05073C]/80 transition-colors font-medium inline-flex items-center space-x-2"
                >
                  <span>Continue Exploring Hotels</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookingPage;