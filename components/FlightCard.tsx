import { Clock, MapPin, Wifi, Utensils, Tv, Plane } from 'lucide-react';
import { Flight } from '../types';

interface FlightCardProps {
  flight: Flight;
  onBookNow: (flight: Flight) => void;
}

const FlightCard = ({ flight, onBookNow }: FlightCardProps) => {
  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi size={16} />;
      case 'meal':
      case 'gourmet meal':
      case 'premium meal':
        return <Utensils size={16} />;
      case 'entertainment':
        return <Tv size={16} />;
      default:
        return null;
    }
  };

  const getClassColor = (flightClass: string) => {
    switch (flightClass) {
      case 'economy':
        return 'bg-green-100 text-green-800';
      case 'premium':
        return 'bg-blue-100 text-blue-800';
      case 'business':
        return 'bg-purple-100 text-purple-800';
      case 'first':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-[#FFFFF7] rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          {/* Airline & Flight Info */}
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <img 
              src={flight.airlineLogo} 
              alt={flight.airline}
              className="w-12 h-12 object-cover rounded-lg"
            />
            <div>
              <h3 className="font-bold text-lg text-[#05073C]">{flight.airline}</h3>
              <p className="text-gray-600 text-sm">{flight.flightNumber}</p>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getClassColor(flight.class)}`}>
                {flight.class.charAt(0).toUpperCase() + flight.class.slice(1)}
              </span>
            </div>
          </div>

          {/* Flight Route */}
          <div className="flex items-center justify-between lg:flex-1 lg:mx-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#05073C]">{flight.departure.time}</div>
              <div className="text-sm text-gray-600">{flight.departure.city}</div>
              <div className="text-xs text-gray-500">{flight.departure.code}</div>
            </div>

            <div className="flex flex-col items-center mx-4">
              <div className="text-sm text-gray-500 mb-1">{flight.duration}</div>
              <div className="w-24 h-px bg-gray-300 relative">
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
                  <Plane size={16} className="text-[#EB662B]" />
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-1">Direct</div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-[#05073C]">{flight.arrival.time}</div>
              <div className="text-sm text-gray-600">{flight.arrival.city}</div>
              <div className="text-xs text-gray-500">{flight.arrival.code}</div>
            </div>
          </div>

          {/* Price & Action */}
          <div className="flex flex-col items-end space-y-3">
            <div className="text-right">
              <div className="text-3xl font-bold text-[#EB662B]">${flight.price}</div>
              <div className="text-sm text-gray-600">per passenger</div>
            </div>
            <div className="text-sm text-gray-500">
              {flight.seats} seats left
            </div>
            <button 
              onClick={() => onBookNow(flight)}
              className="bg-[#05073C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-300"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-gray-200">
          <span className="text-sm font-semibold text-gray-700">Amenities:</span>
          <div className="flex space-x-3">
            {flight.amenities.map((amenity, index) => (
              <div key={index} className="flex items-center space-x-1 text-gray-600">
                {getAmenityIcon(amenity)}
                <span className="text-sm">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;