'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Home, Mail } from 'lucide-react';

const BookingSuccess = () => {
  const [mounted, setMounted] = useState(false);
  const [bookingData, setBookingData] = useState({
    hotelName: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    totalPrice: '0',
    bookingId: ''
  });

  useEffect(() => {
    setMounted(true);
    
    // Get data from URL parameters
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      setBookingData({
        hotelName: urlParams.get('hotelName') || 'Luxury Hotel',
        checkIn: urlParams.get('checkIn') || '',
        checkOut: urlParams.get('checkOut') || '',
        guests: urlParams.get('guests') || '1',
        totalPrice: urlParams.get('totalPrice') || '0',
        bookingId: urlParams.get('bookingId') || `BK${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      });
    }
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#05073C] to-[#EB662B] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="animate-pulse">
            <div className="h-20 w-20 bg-gray-300 rounded-full mx-auto mb-6"></div>
            <div className="h-8 bg-gray-300 rounded mb-4"></div>
            <div className="h-4 bg-gray-300 rounded mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#05073C] to-[#EB662B] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-[#05073C] mb-4">
          Booking Confirmed!
        </h1>
        
        <p className="text-gray-600 mb-6">
          Your booking has been successfully confirmed. We've sent the details to your email.
        </p>

        {/* Booking Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
          <h2 className="font-semibold text-[#05073C] mb-4">Booking Details</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Hotel:</span>
              <span className="font-semibold">{bookingData.hotelName}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Check-in:</span>
              <span className="font-semibold">
                {formatDate(bookingData.checkIn)}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Check-out:</span>
              <span className="font-semibold">
                {formatDate(bookingData.checkOut)}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Guests:</span>
              <span className="font-semibold">{bookingData.guests}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-semibold text-[#EB662B]">
                ${parseFloat(bookingData.totalPrice).toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between border-t border-gray-200 pt-3 mt-3">
              <span className="text-gray-600">Booking ID:</span>
              <span className="font-semibold text-sm">{bookingData.bookingId}</span>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6 text-left">
          <div className="flex items-start space-x-3">
            <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-800 text-sm mb-1">
                What's Next?
              </h3>
              <p className="text-blue-700 text-sm">
                You'll receive a confirmation email with all the details. 
                Our team will contact you within 24 hours to confirm your booking.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Link href="/" passHref>
            <button className="flex-1 bg-[#05073C] text-white py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-300 flex items-center justify-center space-x-2">
              <Home size={18} />
              <span>Home</span>
            </button>
          </Link>
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300"
          >
            Print
          </button>
        </div>

        {/* Contact Information */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Need help? Contact us at{' '}
            <a href="mailto:support@luxuryhotels.com" className="text-[#EB662B] hover:underline">
              support@luxuryhotels.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;