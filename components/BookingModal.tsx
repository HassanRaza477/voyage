import { useState } from 'react';
import { X, Calendar, User, Mail, Phone } from 'lucide-react';
import { Hotel, BookingData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel | null;
  onSubmit: (bookingData: BookingData) => void;
  onBookingSuccess: (bookingData: BookingData) => void;
}

const BookingModal = ({ isOpen, onClose, hotel, onSubmit, onBookingSuccess }: BookingModalProps) => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  if (!isOpen || !hotel) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalPrice = hotel.price * calculateNights();
    const serviceFee = 25;
    const tax = totalPrice * 0.1;
    const finalTotal = totalPrice + serviceFee + tax;

    const finalBookingData: BookingData = {
      hotel: hotel,
      ...bookingData,
      totalPrice: finalTotal
    };

    onSubmit(finalBookingData);
    onBookingSuccess(finalBookingData);
  };

  const calculateNights = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;
    const checkIn = new Date(bookingData.checkIn);
    const checkOut = new Date(bookingData.checkOut);
    const timeDiff = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  const totalPrice = hotel.price * calculateNights();
  const serviceFee = 25;
  const tax = totalPrice * 0.1;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-[#05073C]">Book {hotel.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hotel Details */}
            <div className="lg:col-span-2 bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-4">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-[#05073C]">{hotel.name}</h3>
                  <p className="text-gray-600 text-sm">{hotel.city}, {hotel.COUNTRY}</p>
                  <p className="text-[#EB662B] font-bold text-lg">${hotel.price}/night</p>
                </div>
              </div>
            </div>

            {/* Check-in Date */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                <Calendar size={16} />
                <span>Check-in Date</span>
              </label>
              <input
                type="date"
                required
                value={bookingData.checkIn}
                onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Check-out Date */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                <Calendar size={16} />
                <span>Check-out Date</span>
              </label>
              <input
                type="date"
                required
                value={bookingData.checkOut}
                onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                <User size={16} />
                <span>Guests</span>
              </label>
              <select
                value={bookingData.guests}
                onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value)})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Empty div for spacing */}
            <div></div>

            {/* First Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#05073C]">First Name</label>
              <input
                type="text"
                required
                value={bookingData.firstName}
                onChange={(e) => setBookingData({...bookingData, firstName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                placeholder="Enter your first name"
              />
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#05073C]">Last Name</label>
              <input
                type="text"
                required
                value={bookingData.lastName}
                onChange={(e) => setBookingData({...bookingData, lastName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                placeholder="Enter your last name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                <Mail size={16} />
                <span>Email</span>
              </label>
              <input
                type="email"
                required
                value={bookingData.email}
                onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                placeholder="Enter your email address"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                <Phone size={16} />
                <span>Phone</span>
              </label>
              <input
                type="tel"
                required
                value={bookingData.phone}
                onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                placeholder="Enter your phone number"
              />
            </div>

            {/* Special Requests */}
            <div className="lg:col-span-2 space-y-2">
              <label className="text-sm font-semibold text-[#05073C]">Special Requests</label>
              <textarea
                rows={3}
                value={bookingData.specialRequests}
                onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                placeholder="Any special requests or requirements (optional)..."
              />
            </div>

            {/* Price Summary */}
            <div className="lg:col-span-2 bg-[#05073C] text-white p-4 rounded-lg">
              <h3 className="font-semibold mb-3">Price Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>Room Price ({calculateNights()} nights):</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Service Fee:</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tax (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-lg border-t border-gray-600 pt-2 mt-2">
                  <span>Total Amount:</span>
                  <span>${(totalPrice + serviceFee + tax).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#EB662B] text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;