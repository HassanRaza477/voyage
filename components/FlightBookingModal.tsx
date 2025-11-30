import { useState } from 'react';
import { X, User, Mail, Phone, CreditCard, Plane, MapPin, Clock } from 'lucide-react';
import { Flight, FlightBookingData } from '../types';

interface FlightBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  flight: Flight | null;
  onSubmit: (bookingData: FlightBookingData) => void;
}

const FlightBookingModal = ({ isOpen, onClose, flight, onSubmit }: FlightBookingModalProps) => {
  const [bookingData, setBookingData] = useState({
    passengers: 1,
    travelClass: 'economy',
    passengerDetails: [
      {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        passport: ''
      }
    ],
    specialRequests: '',
    paymentMethod: 'credit_card'
  });

  if (!isOpen || !flight) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const totalPrice = calculateTotalPrice();

    // Build the payload using only the properties defined in FlightBookingData.
    // If totalPrice needs to be sent, consider adding it to the FlightBookingData type.
    const finalBookingData: FlightBookingData = {
      flight: flight,
      ...bookingData
    };

    onSubmit(finalBookingData);
  };

  const calculateTotalPrice = () => {
    let basePrice = flight.price;
    
    // Apply class multiplier
    switch (bookingData.travelClass) {
      case 'premium':
        basePrice *= 1.5;
        break;
      case 'business':
        basePrice *= 2.5;
        break;
      case 'first':
        basePrice *= 4;
        break;
      default:
        basePrice *= 1;
    }
    
    return basePrice * bookingData.passengers;
  };

  const updatePassengerDetails = (index: number, field: string, value: string) => {
    const updatedPassengers = [...bookingData.passengerDetails];
    updatedPassengers[index] = {
      ...updatedPassengers[index],
      [field]: value
    };
    setBookingData({ ...bookingData, passengerDetails: updatedPassengers });
  };

  const addPassenger = () => {
    if (bookingData.passengerDetails.length < bookingData.passengers) {
      setBookingData({
        ...bookingData,
        passengerDetails: [
          ...bookingData.passengerDetails,
          { firstName: '', lastName: '', email: '', phone: '', passport: '' }
        ]
      });
    }
  };

  const totalPrice = calculateTotalPrice();
  const tax = totalPrice * 0.1; // 10% tax
  const serviceFee = 25;
  const finalTotal = totalPrice + tax + serviceFee;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-[#05073C]">Book Flight</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Flight Details */}
            <div className="lg:col-span-3 bg-gray-50 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img 
                    src={flight.airlineLogo} 
                    alt={flight.airline}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-bold text-xl text-[#05073C]">{flight.airline}</h3>
                    <p className="text-gray-600">{flight.flightNumber} • {flight.class.charAt(0).toUpperCase() + flight.class.slice(1)} Class</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#EB662B]">${flight.price}</div>
                  <div className="text-gray-600">per passenger</div>
                </div>
              </div>

              {/* Flight Route */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#05073C]">{flight.departure.time}</div>
                  <div className="text-gray-600">{flight.departure.city}</div>
                  <div className="text-sm text-gray-500">{flight.departure.airport} ({flight.departure.code})</div>
                </div>

                <div className="flex flex-col items-center mx-4">
                  <div className="text-gray-500 mb-1">{flight.duration}</div>
                  <div className="w-32 h-px bg-gray-300 relative">
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                      <Plane size={20} className="text-[#EB662B]" />
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 mt-1">Direct</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-[#05073C]">{flight.arrival.time}</div>
                  <div className="text-gray-600">{flight.arrival.city}</div>
                  <div className="text-sm text-gray-500">{flight.arrival.airport} ({flight.arrival.code})</div>
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Passengers */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                    <User size={16} />
                    <span>Passengers</span>
                  </label>
                  <select
                    value={bookingData.passengers}
                    onChange={(e) => setBookingData({...bookingData, passengers: parseInt(e.target.value)})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                    ))}
                  </select>
                </div>

                {/* Travel Class */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#05073C]">Travel Class</label>
                  <select
                    value={bookingData.travelClass}
                    onChange={(e) => setBookingData({...bookingData, travelClass: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                  >
                    <option value="economy">Economy</option>
                    <option value="premium">Premium Economy</option>
                    <option value="business">Business Class</option>
                    <option value="first">First Class</option>
                  </select>
                </div>
              </div>

              {/* Passenger Details */}
              <div>
                <h3 className="font-semibold text-[#05073C] mb-4">Passenger Details</h3>
                <div className="space-y-4">
                  {bookingData.passengerDetails.map((passenger, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-[#05073C] mb-3">Passenger {index + 1}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-gray-700">First Name</label>
                          <input
                            type="text"
                            required
                            value={passenger.firstName}
                            onChange={(e) => updatePassengerDetails(index, 'firstName', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                            placeholder="First name"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-gray-700">Last Name</label>
                          <input
                            type="text"
                            required
                            value={passenger.lastName}
                            onChange={(e) => updatePassengerDetails(index, 'lastName', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                            placeholder="Last name"
                          />
                        </div>
                        <div>
                          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                            <Mail size={16} />
                            <span>Email</span>
                          </label>
                          <input
                            type="email"
                            required
                            value={passenger.email}
                            onChange={(e) => updatePassengerDetails(index, 'email', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                            placeholder="Email address"
                          />
                        </div>
                        <div>
                          <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                            <Phone size={16} />
                            <span>Phone</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={passenger.phone}
                            onChange={(e) => updatePassengerDetails(index, 'phone', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                            placeholder="Phone number"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-sm font-semibold text-gray-700">Passport Number (Optional)</label>
                          <input
                            type="text"
                            value={passenger.passport}
                            onChange={(e) => updatePassengerDetails(index, 'passport', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                            placeholder="Passport number"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {bookingData.passengerDetails.length < bookingData.passengers && (
                    <button
                      type="button"
                      onClick={addPassenger}
                      className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      + Add Passenger {bookingData.passengerDetails.length + 1}
                    </button>
                  )}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="text-sm font-semibold text-[#05073C]">Special Requests</label>
                <textarea
                  rows={3}
                  value={bookingData.specialRequests}
                  onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                  placeholder="Any special requests or requirements..."
                />
              </div>
            </div>

            {/* Price Summary & Payment */}
            <div className="space-y-6">
              {/* Price Summary */}
              <div className="bg-[#05073C] text-white rounded-lg p-6">
                <h3 className="font-semibold mb-4 text-lg">Price Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Base Fare ({bookingData.passengers} passengers):</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (10%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Fee:</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-gray-600 pt-3 mt-3">
                    <span>Total Amount:</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-[#05073C] mb-4">Payment Method</h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="credit_card"
                      checked={bookingData.paymentMethod === 'credit_card'}
                      onChange={(e) => setBookingData({...bookingData, paymentMethod: e.target.value})}
                      className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                    />
                    <CreditCard size={20} />
                    <span>Credit/Debit Card</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={bookingData.paymentMethod === 'paypal'}
                      onChange={(e) => setBookingData({...bookingData, paymentMethod: e.target.value})}
                      className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                    />
                    <span>PayPal</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value="bank_transfer"
                      checked={bookingData.paymentMethod === 'bank_transfer'}
                      onChange={(e) => setBookingData({...bookingData, paymentMethod: e.target.value})}
                      className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                    />
                    <span>Bank Transfer</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-200">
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

export default FlightBookingModal;