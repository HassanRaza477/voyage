import { X, Star, MapPin, Phone, Check, Plus } from 'lucide-react';
import { Hotel } from '../types';

interface HotelDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel | null;
  onBookNow: (hotel: Hotel) => void;
}

const HotelDetailsModal = ({ isOpen, onClose, hotel, onBookNow }: HotelDetailsModalProps) => {
  if (!isOpen || !hotel) return null;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${index < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
          }`}
      />
    ));
  };

  function onAddToBooking(hotel: Hotel) {
    throw new Error('Function not implemented.');
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-[#05073C]">{hotel.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hotel Image */}
            <div>
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>

            {/* Hotel Details */}
            <div className="space-y-6">
              {/* Rating and Price */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    {renderStars(hotel.rating)}
                    <span className="text-lg font-semibold">{hotel.rating}/5</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MapPin size={16} />
                    <span>{hotel.city}, {hotel.COUNTRY}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#EB662B]">
                    ${hotel.price}
                  </div>
                  <div className="text-gray-600">per night</div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-[#05073C] mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-[#05073C] mb-2">Address</h3>
                  <p className="text-gray-700">{hotel.address}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#05073C] mb-2">Contact</h3>
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Phone size={16} />
                    <span>{hotel.phone}</span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-semibold text-[#05073C] mb-4">Amenities & Services</h3>
                <div className="grid grid-cols-2 gap-3">
                  {hotel.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check size={16} className="text-green-500" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
            // Add this button to your existing HotelDetailsModal component
            <button
              onClick={() => {
                onAddToBooking?.(hotel);
                onClose();
              }}
              className="flex-1 bg-gray-100 text-[#05073C] py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
            >
              <Plus size={18} />
              <span>Add to Booking</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetailsModal;