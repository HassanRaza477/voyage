import { X } from 'lucide-react';
import { FilterOptions } from '../types';

interface FilterSidebarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void; // This should accept FilterOptions
  isOpen: boolean;
  onClose: () => void;
  countries: string[];
  cities: string[];
}

const FilterSidebar = ({ filters, onFiltersChange, isOpen, onClose, countries, cities }: FilterSidebarProps) => {
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'budget', label: 'Budget' },
    { value: 'standard', label: 'Standard' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'resort', label: 'Resort' }
  ];

  const ratings = [
    { value: 0, label: 'Any Rating' },
    { value: 4.5, label: '4.5+ Stars' },
    { value: 4, label: '4+ Stars' },
    { value: 3.5, label: '3.5+ Stars' },
    { value: 3, label: '3+ Stars' }
  ];

  const updateFilters = (updates: Partial<FilterOptions>) => {
    onFiltersChange({ ...filters, ...updates });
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
          {/* Mobile Close Button */}
          <div className="flex justify-between items-center mb-6 lg:hidden">
            <h3 className="text-xl font-bold text-[#05073C]">Filters</h3>
            <button onClick={onClose}>
              <X size={24} />
            </button>
          </div>

          {/* Country Filter */}
          <div className="mb-8">
            <h4 className="font-semibold text-[#05073C] mb-4">Country</h4>
            <select
              value={filters.country}
              onChange={(e) => updateFilters({ country: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
            >
              {countries.map(country => (
                <option key={country} value={country}>
                  {country === 'all' ? 'All Countries' : country}
                </option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div className="mb-8">
            <h4 className="font-semibold text-[#05073C] mb-4">City</h4>
            <select
              value={filters.city}
              onChange={(e) => updateFilters({ city: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
            >
              {cities.map(city => (
                <option key={city} value={city}>
                  {city === 'all' ? 'All Cities' : city}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <h4 className="font-semibold text-[#05073C] mb-4">Hotel Category</h4>
            <div className="space-y-2">
              {categories.map(category => (
                <label key={category.value} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={category.value}
                    checked={filters.category === category.value}
                    onChange={(e) => updateFilters({ category: e.target.value })}
                    className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                  />
                  <span className="text-gray-700">{category.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h4 className="font-semibold text-[#05073C] mb-4">
              Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </h4>
            <div className="space-y-4">
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={filters.priceRange[0]}
                onChange={(e) => updateFilters({ 
                  priceRange: [parseInt(e.target.value), filters.priceRange[1]] 
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={filters.priceRange[1]}
                onChange={(e) => updateFilters({ 
                  priceRange: [filters.priceRange[0], parseInt(e.target.value)] 
                })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-8">
            <h4 className="font-semibold text-[#05073C] mb-4">Minimum Rating</h4>
            <div className="space-y-2">
              {ratings.map(rating => (
                <label key={rating.value} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    value={rating.value}
                    checked={filters.rating === rating.value}
                    onChange={(e) => updateFilters({ rating: parseFloat(e.target.value) })}
                    className="w-4 h-4 text-[#EB662B] focus:ring-[#EB662B]"
                  />
                  <span className="text-gray-700">{rating.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => {
              const newFilters = { ...filters } as any;
              newFilters.country = 'all';
              newFilters.city = 'all';
              newFilters.priceRange = [0, 2000];
              newFilters.category = 'all';
              newFilters.rating = 0;
              onFiltersChange(newFilters);
            }}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;