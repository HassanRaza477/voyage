'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Calendar, MapPin, Hotel, Download, ArrowLeft, Mail } from 'lucide-react';

interface ConfirmationData {
  cart: any[];
  details: any;
  summary: any;
  customer: any;
  bookingId: string;
  bookingDate: string;
}

const ConfirmationPage = () => {
  const [confirmationData, setConfirmationData] = useState<ConfirmationData | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedConfirmation = localStorage.getItem('bookingConfirmation');
    if (savedConfirmation) {
      setConfirmationData(JSON.parse(savedConfirmation));
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#05073C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading confirmation...</p>
        </div>
      </div>
    );
  }

  if (!confirmationData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Hotel size={32} className="text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Booking Confirmation Found</h2>
          <p className="text-gray-600 mb-6">Please complete your booking first.</p>
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 bg-[#05073C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#05073C]/90 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Hotels</span>
          </Link>
        </div>
      </div>
    );
  }

  const { cart, details, summary, customer, bookingId, bookingDate } = confirmationData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h1 className="text-4xl font-bold text-[#05073C] mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 text-lg">Thank you for your booking. Your reservation is now confirmed.</p>
            <div className="mt-4 bg-white inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-200">
              <span className="text-green-600 font-semibold">Booking ID: {bookingId}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Booking Details */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-[#05073C] mb-6">Booking Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Calendar className="text-blue-500" size={20} />
                      <div>
                        <p className="font-semibold text-gray-700">Check-in Date</p>
                        <p className="text-gray-600">{details.checkIn}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="text-blue-500" size={20} />
                      <div>
                        <p className="font-semibold text-gray-700">Check-out Date</p>
                        <p className="text-gray-600">{details.checkOut}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Hotel className="text-blue-500" size={20} />
                      <div>
                        <p className="font-semibold text-gray-700">Guests</p>
                        <p className="text-gray-600">{details.guests} {details.guests === 1 ? 'Guest' : 'Guests'}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-gray-700 mb-1">Booking Date</p>
                      <p className="text-gray-600">{new Date(bookingDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700 mb-1">Booking Time</p>
                      <p className="text-gray-600">{new Date(bookingDate).toLocaleTimeString()}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700 mb-1">Status</p>
                      <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        <CheckCircle size={14} className="mr-1" />
                        Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-[#05073C] mb-6">Guest Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-gray-700">Full Name</p>
                    <p className="text-gray-600">{customer.firstName} {customer.lastName}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Email</p>
                    <p className="text-gray-600">{customer.email}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Phone</p>
                    <p className="text-gray-600">{customer.phone}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Address</p>
                    <p className="text-gray-600">{customer.address}, {customer.city}, {customer.country} {customer.zipCode}</p>
                  </div>
                </div>
              </div>

              {/* Booked Hotels */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h2 className="text-2xl font-bold text-[#05073C] mb-6">Booked Hotels ({cart.length})</h2>
                <div className="space-y-6">
                  {cart.map((hotel, index) => (
                    <div key={hotel.id} className="flex flex-col md:flex-row gap-4 p-4 border-2 border-gray-100 rounded-xl">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full md:w-32 h-32 object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = '/placeholder-hotel.jpg';
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#05073C] mb-2">{hotel.name}</h3>
                        <div className="flex items-center space-x-2 text-gray-600 mb-2">
                          <MapPin size={16} />
                          <span className="text-sm">{hotel.city}, {hotel.COUNTRY}</span>
                        </div>
                        {hotel.amenities && hotel.amenities.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {hotel.amenities.slice(0, 3).map((amenity: string, idx: number) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium"
                              >
                                {amenity}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#05073C]">
                          ${hotel.price}
                          <span className="text-sm font-normal text-gray-600">/night</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary & Actions */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
                <h2 className="text-2xl font-bold text-[#05073C] mb-6">Booking Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">${summary.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxes & Fees</span>
                    <span className="font-semibold">${summary.taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Charge</span>
                    <span className="font-semibold">${summary.serviceCharge.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold text-[#05073C]">
                      <span>Total Paid</span>
                      <span>${summary.grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handlePrint}
                    className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    <Download size={18} />
                    <span>Download Receipt</span>
                  </button>
                  <Link
                    href="/"
                    className="block w-full text-center bg-gradient-to-r from-[#05073C] to-[#1a1f5c] text-white py-3 rounded-xl font-semibold hover:from-[#1a1f5c] hover:to-[#05073C] transition-all duration-300"
                  >
                    Book Another Hotel
                  </Link>
                  <Link
                    href="/my-bookings"
                    className="block w-full text-center border-2 border-[#05073C] text-[#05073C] py-3 rounded-xl font-semibold hover:bg-[#05073C] hover:text-white transition-all duration-300"
                  >
                    View My Bookings
                  </Link>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                  <div className="flex items-center space-x-2 text-blue-700 mb-2">
                    <Mail size={16} />
                    <span className="font-semibold">What's Next?</span>
                  </div>
                  <p className="text-blue-600 text-sm">
                    You will receive a confirmation email with all booking details and check-in instructions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
