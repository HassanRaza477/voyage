import { useState } from 'react';
import { X, Sliders } from 'lucide-react';
import { FlightFilterOptions } from '../types';

interface FlightFilterSidebarProps {
  filters: FlightFilterOptions;
  onFiltersChange: (filters: FlightFilterOptions) => void;
  isOpen: boolean;
  onClose: () => void;
  airlines: string[];
  cities: string[];
}

const FlightFilterSidebar = ({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onClose, 
  airlines, 
  cities 
}: FlightFilterSidebarProps) => {
  const [tempFilters, setTempFilters] = useState(filters);

  const flightClasses = [
    { value: 'all', label: 'All Classes' },
    { value: 'economy', label: 'Economy' },
    { value: 'premium', label: 'Premium Economy' },
    { value: 'business', label: 'Business' },
    { value: 'first', label: 'First Class' }
  ];

  const updateTempFilters = (updates: Partial<FlightFilterOptions>) => {
    setTempFilters({ ...tempFilters, ...updates });
  };

  const applyFilters = () => {
    onFiltersChange(tempFilters);
  };

  const resetFilters = () => {
    const defaultFilters: FlightFilterOptions = {
      departure: '',
      arrival: '',
      date: '',
      class: 'all',
      priceRange: [0, 5000],
      airlines: []
    };
    setTempFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const handleAirlineChange = (airline: string) => {
    const updatedAirlines = tempFilters.airlines.includes(airline)
      ? tempFilters.airlines.filter(a => a !== airline)
      : [...tempFilters.airlines, airline];
    
    updateTempFilters({ airlines: updatedAirlines });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static top-0 left-0 h-full lg:h-auto w-80 lg:w-full bg-white shadow-xl lg:shadow-none 
        transform transition-transform duration-300 z-50 lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <Sliders size={20} className="text-[#05073C]" />
              <h3 className="text-xl font-bold text-[#05073C]">Filters</h3>
            </div>
            <button 
              onClick={onClose}
              className="lg:hidden text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>

          {/* Departure City */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#05073C] mb-3">Departure From</h4>
            <select
              value={tempFilters.departure}
              onChange={(e) => updateTempFilters({ departure: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Arrival City */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#05073C] mb-3">Arrival To</h4>
            <select
              value={tempFilters.arrival}
              onChange={(e) => updateTempFilters({ arrival: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
            >
              <option value="">All Cities</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Flight Class */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#05073C] mb-3">Flight Class</h4>
            <div className="space-y-2">
              {flightClasses.map(flightClass => (
                <label key={flightClass.value} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="class"
                    value={flightClass.value}
                    checked={tempFilters.class === flightClass.value}
                    onChange={(e) => updateTempFilters({ class: e.target.value })}
                    className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                  />
                  <span className="text-gray-700">{flightClass.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#05073C] mb-3">
              Price Range: ${tempFilters.priceRange[0]} - ${tempFilters.priceRange[1]}
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>${tempFilters.priceRange[0]}</span>
                <span>${tempFilters.priceRange[1]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={tempFilters.priceRange[0]}
                onChange={(e) => updateTempFilters({ 
                  priceRange: [parseInt(e.target.value), tempFilters.priceRange[1]] 
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={tempFilters.priceRange[1]}
                onChange={(e) => updateTempFilters({ 
                  priceRange: [tempFilters.priceRange[0], parseInt(e.target.value)] 
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Airlines */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#05073C] mb-3">Airlines</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {airlines.map(airline => (
                <label key={airline} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tempFilters.airlines.includes(airline)}
                    onChange={() => handleAirlineChange(airline)}
                    className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B] rounded"
                  />
                  <span className="text-gray-700">{airline}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 sticky bottom-0 bg-white pt-4">
            <button
              onClick={applyFilters}
              className="w-full bg-[#EB662B] text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
              Apply Filters
            </button>
            <button
              onClick={resetFilters}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlightFilterSidebar;