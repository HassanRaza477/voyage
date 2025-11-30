import { Star, MapPin, Eye, Calendar, Plus } from 'lucide-react';
import { Hotel } from '@/types';

interface HotelCardProps {
  hotel: Hotel;
  onViewDetails: (hotel: Hotel) => void;
  onBookNow: (hotel: Hotel) => void;
  onAddToBooking: (hotel: Hotel) => void;
}

const HotelCard = ({ hotel, onViewDetails, onBookNow, onAddToBooking }: HotelCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      <div className="relative">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <Star className="text-yellow-400 fill-current" size={16} />
          <span className="font-semibold text-gray-800">{hotel.rating}</span>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-[#EB662B] text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
            {hotel.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-[#05073C] line-clamp-2 flex-1">{hotel.name}</h3>
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-4">
          <MapPin size={16} />
          <span className="text-sm">{hotel.city}, {hotel.COUNTRY}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">{hotel.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
              +{hotel.amenities.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-2xl font-bold text-[#05073C]">
              ${hotel.price}
              <span className="text-sm font-normal text-gray-600">/night</span>
            </div>
            <div className="text-sm text-gray-500">Includes taxes & fees</div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 bg-green-50 text-green-600 px-2 py-1 rounded-full">
              <Star size={12} className="fill-current" />
              <span className="text-xs font-semibold">{hotel.rating}/5</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">Excellent</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col space-y-3">
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => onAddToBooking(hotel)}
              className="w-full bg-gradient-to-r from-[#EB662B] to-orange-500 text-white py-3 rounded-xl font-semibold  transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <Plus size={18} />
              <span>Add to Booking</span>
            </button>
            <button
              onClick={() => onViewDetails(hotel)}
              className="w-full bg-gradient-to-r from-[#05073C] to-[#1a1f5c] text-white py-3 rounded-xl font-semibold hover:from-[#1a1f5c] hover:to-[#05073C] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <Eye size={18} />
              <span>View Details</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;