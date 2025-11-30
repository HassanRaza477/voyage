'use client';
import { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, Plane, Clock, MapPin, Users, X, ChevronDown } from 'lucide-react';
import { Flight, FlightFilterOptions } from '@/types';
import FlightCard from '@/components/FlightCard';
import FlightFilterSidebar from '@/components/FlightFilterSidebar';
import FlightBookingModal from '@/components/FlightBookingModal';

// Move sampleFlights outside the component to avoid closure issues
const sampleFlights: Flight[] = [
  {
    id: 1,
    airline: "Emirates",
    flightNumber: "EK 202",
    departure: {
      city: "Dubai",
      airport: "Dubai International",
      code: "DXB",
      time: "08:00",
      date: "2024-12-20"
    },
    arrival: {
      city: "London",
      airport: "Heathrow Airport",
      code: "LHR",
      time: "12:30",
      date: "2024-12-20"
    },
    duration: "7h 30m",
    price: 650,
    class: "economy",
    seats: 45,
    amenities: ["WiFi", "Entertainment", "Meal", "USB Port"],
    airlineLogo: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-4.0.3&w=1000&q=80"
  },
  {
    id: 2,
    airline: "Qatar Airways",
    flightNumber: "QR 015",
    departure: {
      city: "Doha",
      airport: "Hamad International",
      code: "DOH",
      time: "14:20",
      date: "2024-12-20"
    },
    arrival: {
      city: "New York",
      airport: "JFK Airport",
      code: "JFK",
      time: "19:45",
      date: "2024-12-20"
    },
    duration: "12h 25m",
    price: 850,
    class: "business",
    seats: 12,
    amenities: ["WiFi", "Entertainment", "Gourmet Meal", "Lie-flat Seat", "Lounge Access"],
    airlineLogo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&w=1000&q=80"
  },
  {
    id: 3,
    airline: "Singapore Airlines",
    flightNumber: "SQ 317",
    departure: {
      city: "Singapore",
      airport: "Changi Airport",
      code: "SIN",
      time: "23:45",
      date: "2024-12-20"
    },
    arrival: {
      city: "Sydney",
      airport: "Kingsford Smith",
      code: "SYD",
      time: "09:30",
      date: "2024-12-21"
    },
    duration: "7h 45m",
    price: 720,
    class: "premium",
    seats: 28,
    amenities: ["WiFi", "Entertainment", "Premium Meal", "Extra Legroom", "Priority Boarding"],
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&w=1000&q=80"
  },
  {
    id: 4,
    airline: "British Airways",
    flightNumber: "BA 011",
    departure: {
      city: "London",
      airport: "Heathrow Airport",
      code: "LHR",
      time: "10:15",
      date: "2024-12-20"
    },
    arrival: {
      city: "Dubai",
      airport: "Dubai International",
      code: "DXB",
      time: "20:00",
      date: "2024-12-20"
    },
    duration: "6h 45m",
    price: 580,
    class: "economy",
    seats: 52,
    amenities: ["WiFi", "Entertainment", "Meal", "USB Port"],
    airlineLogo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&w=1000&q=80"
  },
  {
    id: 5,
    airline: "Etihad Airways",
    flightNumber: "EY 076",
    departure: {
      city: "Abu Dhabi",
      airport: "Abu Dhabi International",
      code: "AUH",
      time: "02:30",
      date: "2024-12-20"
    },
    arrival: {
      city: "Paris",
      airport: "Charles de Gaulle",
      code: "CDG",
      time: "07:15",
      date: "2024-12-20"
    },
    duration: "7h 45m",
    price: 690,
    class: "economy",
    seats: 38,
    amenities: ["WiFi", "Entertainment", "Meal", "USB Port", "Blanket"],
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&w=1000&q=80"
  },
  {
    id: 6,
    airline: "Turkish Airlines",
    flightNumber: "TK 1984",
    departure: {
      city: "Istanbul",
      airport: "Istanbul Airport",
      code: "IST",
      time: "13:45",
      date: "2024-12-20"
    },
    arrival: {
      city: "Tokyo",
      airport: "Narita International",
      code: "NRT",
      time: "06:30",
      date: "2024-12-21"
    },
    duration: "11h 45m",
    price: 920,
    class: "business",
    seats: 8,
    amenities: ["WiFi", "Entertainment", "Gourmet Meal", "Lie-flat Seat", "Lounge Access", "Amenity Kit"],
    airlineLogo: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-4.0.3&w=1000&q=80"
  }
];

const popularAirports = [
  // Pakistani Airports
  { code: 'KHI', name: 'Jinnah International', city: 'Karachi', country: 'Pakistan' },
  { code: 'LHE', name: 'Allama Iqbal International', city: 'Lahore', country: 'Pakistan' },
  { code: 'ISB', name: 'Islamabad International', city: 'Islamabad', country: 'Pakistan' },
  { code: 'PEW', name: 'Peshawar International', city: 'Peshawar', country: 'Pakistan' },

  // International Airports
  { code: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'UAE' },
  { code: 'JFK', name: 'John F. Kennedy', city: 'New York', country: 'USA' },
  { code: 'LHR', name: 'Heathrow', city: 'London', country: 'UK' },
  { code: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France' },
  { code: 'SIN', name: 'Changi', city: 'Singapore', country: 'Singapore' },
  { code: 'BKK', name: 'Suvarnabhumi', city: 'Bangkok', country: 'Thailand' },
  { code: 'SYD', name: 'Kingsford Smith', city: 'Sydney', country: 'Australia' },
  { code: 'FRA', name: 'Frankfurt', city: 'Frankfurt', country: 'Germany' },
  { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey' },
  { code: 'DEL', name: 'Indira Gandhi', city: 'Delhi', country: 'India' },
  { code: 'LAX', name: 'Los Angeles', city: 'Los Angeles', country: 'USA' },
  { code: 'ORD', name: 'O\'Hare', city: 'Chicago', country: 'USA' },
  { code: 'HKG', name: 'Hong Kong International', city: 'Hong Kong', country: 'China' },
  { code: 'ICN', name: 'Incheon', city: 'Seoul', country: 'South Korea' },
  { code: 'AMS', name: 'Schiphol', city: 'Amsterdam', country: 'Netherlands' }
];

const FlightsPage = () => {
  const urlSearchParams = useSearchParams();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [filters, setFilters] = useState<FlightFilterOptions>({
    departure: '',
    arrival: '',
    date: '',
    class: 'all',
    priceRange: [0, 5000],
    airlines: []
  });
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    departDate: '',
    passengers: 1
  });

  const [fromSuggestions, setFromSuggestions] = useState<any[]>([]);
  const [toSuggestions, setToSuggestions] = useState<any[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const fromInputRef = useRef<HTMLInputElement>(null);
  const toInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setFlights(sampleFlights);
    setFilteredFlights(sampleFlights);
  }, []);

  useEffect(() => {
    const from = urlSearchParams.get('from');
    const to = urlSearchParams.get('to');
    const date = urlSearchParams.get('date');

    if (from || to || date) {
      setSearchParams(prev => ({
        ...prev,
        from: from || '',
        to: to || '',
        departDate: date || '',
      }));

      setTimeout(() => {
        searchButtonRef.current?.click();
      }, 100);
    }
  }, [urlSearchParams]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (fromInputRef.current && !fromInputRef.current.contains(event.target as Node)) {
        setShowFromSuggestions(false);
      }
      if (toInputRef.current && !toInputRef.current.contains(event.target as Node)) {
        setShowToSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let result = flights;

    if (filters.departure) {
      result = result.filter(flight =>
        flight.departure.city.toLowerCase().includes(filters.departure.toLowerCase()) ||
        flight.departure.code.toLowerCase().includes(filters.departure.toLowerCase())
      );
    }

    if (filters.arrival) {
      result = result.filter(flight =>
        flight.arrival.city.toLowerCase().includes(filters.arrival.toLowerCase()) ||
        flight.arrival.code.toLowerCase().includes(filters.arrival.toLowerCase())
      );
    }

    if (filters.class !== 'all') {
      result = result.filter(flight => flight.class === filters.class);
    }

    result = result.filter(flight =>
      flight.price >= filters.priceRange[0] && flight.price <= filters.priceRange[1]
    );

    if (filters.airlines.length > 0) {
      result = result.filter(flight => filters.airlines.includes(flight.airline));
    }

    setFilteredFlights(result);
  }, [filters, flights]);

  const handleFromInputChange = (value: string) => {
    setSearchParams({ ...searchParams, from: value });

    if (value.length > 1) {
      const filtered = popularAirports.filter(airport =>
        airport.city.toLowerCase().includes(value.toLowerCase()) ||
        airport.code.toLowerCase().includes(value.toLowerCase()) ||
        airport.name.toLowerCase().includes(value.toLowerCase()) ||
        airport.country.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setFromSuggestions(filtered);
      setShowFromSuggestions(true);
    } else {
      setFromSuggestions([]);
      setShowFromSuggestions(false);
    }
  };

  const handleToInputChange = (value: string) => {
    setSearchParams({ ...searchParams, to: value });

    if (value.length > 1) {
      const filtered = popularAirports.filter(airport =>
        airport.city.toLowerCase().includes(value.toLowerCase()) ||
        airport.code.toLowerCase().includes(value.toLowerCase()) ||
        airport.name.toLowerCase().includes(value.toLowerCase()) ||
        airport.country.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setToSuggestions(filtered);
      setShowToSuggestions(true);
    } else {
      setToSuggestions([]);
      setShowToSuggestions(false);
    }
  };

  const handleSuggestionSelect = (type: 'from' | 'to', airport: any) => {
    if (type === 'from') {
      setSearchParams({ ...searchParams, from: airport.code });
      setShowFromSuggestions(false);
    } else {
      setSearchParams({ ...searchParams, to: airport.code });
      setShowToSuggestions(false);
    }
  };

  const handleSwapLocations = () => {
    setSearchParams({
      ...searchParams,
      from: searchParams.to,
      to: searchParams.from
    });
  };

  const handleBookFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setIsBookingModalOpen(true);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSearchError('');

    if (!searchParams.from || !searchParams.to) {
      setSearchError('Please enter both departure and arrival locations');
      setIsLoading(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('🔍 Searching flights:', searchParams);

      let filtered = sampleFlights.filter(flight => {
        let matches = true;
        if (searchParams.from) {
          const fromUpper = searchParams.from.toUpperCase();
          matches = matches && (
            flight.departure.code.toUpperCase().includes(fromUpper) ||
            flight.departure.city.toUpperCase().includes(fromUpper) ||
            flight.departure.airport.toUpperCase().includes(fromUpper)
          );
        }
        if (searchParams.to) {
          const toUpper = searchParams.to.toUpperCase();
          matches = matches && (
            flight.arrival.code.toUpperCase().includes(toUpper) ||
            flight.arrival.city.toUpperCase().includes(toUpper) ||
            flight.arrival.airport.toUpperCase().includes(toUpper)
          );
        }
        if (searchParams.departDate && flight.departure.date !== searchParams.departDate) {
          matches = false;
        }
        return matches;
      });

      if (filtered.length === 0) {
        setSearchError('No exact matches found. Showing related flights as a fallback.');
        filtered = sampleFlights.slice(0, 4); // Fallback to a few samples
      } else {
        setSearchError('');
      }

      setFlights(filtered);
      setFilteredFlights(filtered);

    } catch (error) {
      console.error('Search error:', error);
      setSearchError('An error occurred during search. Showing sample data.');
      setFlights(sampleFlights);
      setFilteredFlights(sampleFlights);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingSubmit = (bookingData: any) => {
    console.log('Flight booking submitted:', bookingData);
    setIsBookingModalOpen(false);

    const params = new URLSearchParams({
      airline: bookingData.flight.airline,
      flightNumber: bookingData.flight.flightNumber,
      from: bookingData.flight.departure.city,
      to: bookingData.flight.arrival.city,
      date: bookingData.flight.departure.date,
      passengers: bookingData.passengers.toString(),
      totalPrice: bookingData.totalPrice.toFixed(2),
      bookingId: `FL${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });

    window.location.href = `/booking-success?${params.toString()}`;
  };

  const airlines = [...new Set(sampleFlights.map(flight => flight.airline))];
  const cities = [...new Set([
    ...sampleFlights.map(flight => flight.departure.city),
    ...sampleFlights.map(flight => flight.arrival.city)
  ])];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-96 bg-gradient-to-br from-[#05073C] via-[#1a1f5c] to-[#EB662B] text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Find & Book <span className="block text-[#EB662B]">Your Perfect Flight</span>
          </h1>
          <p className="text-xl mb-8 max-w-2xl">
            Discover the best deals on flights worldwide. Comfort, reliability, and great prices guaranteed.
          </p>
        </div>
      </section>

      <section className="relative -mt-20 z-30">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9 gap-4">
                <div className="lg:col-span-3 space-y-2 relative" ref={fromInputRef}>
                  <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                    <MapPin size={16} /> <span>From</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="City or airport"
                      value={searchParams.from}
                      onChange={(e) => handleFromInputChange(e.target.value)}
                      onFocus={() => searchParams.from.length > 1 && setShowFromSuggestions(true)}
                      className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <Plane size={18} />
                    </div>
                  </div>

                  {showFromSuggestions && fromSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-xl z-20 mt-1 max-h-60 overflow-y-auto">
                      <div className="p-2 border-b border-gray-200">
                        <span className="text-xs font-semibold text-gray-500">POPULAR AIRPORTS</span>
                      </div>
                      {fromSuggestions.map(airport => (
                        <div
                          key={airport.code}
                          className="p-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          onClick={() => handleSuggestionSelect('from', airport)}
                        >
                          <div className="font-semibold text-[#05073C]">{airport.city} <span className="text-[#EB662B]">({airport.code})</span></div>
                          <div className="text-sm text-gray-600">{airport.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-1 flex items-end justify-center pb-2">
                  <button type="button" onClick={handleSwapLocations} className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-full" title="Swap locations">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                  </button>
                </div>

                <div className="lg:col-span-3 space-y-2 relative" ref={toInputRef}>
                  <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                    <MapPin size={16} /> <span>To</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="City or airport"
                      value={searchParams.to}
                      onChange={(e) => handleToInputChange(e.target.value)}
                      onFocus={() => searchParams.to.length > 1 && setShowToSuggestions(true)}
                      className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <MapPin size={18} />
                    </div>
                  </div>

                  {showToSuggestions && toSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-xl z-20 mt-1 max-h-60 overflow-y-auto">
                      <div className="p-2 border-b border-gray-200"><span className="text-xs font-semibold text-gray-500">POPULAR AIRPORTS</span></div>
                      {toSuggestions.map(airport => (
                        <div key={airport.code} className="p-3 hover:bg-blue-50 cursor-pointer" onClick={() => handleSuggestionSelect('to', airport)}>
                          <div className="font-semibold">{airport.city} ({airport.code})</div>
                          <div className="text-sm text-gray-500">{airport.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-1 space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                    <Clock size={16} /> <span>Departure</span>
                  </label>
                  <input type="date" value={searchParams.departDate} onChange={(e) => setSearchParams({ ...searchParams, departDate: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg" min={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="lg:col-span-1 space-y-2">
                  <label className="flex items-center space-x-2 text-sm font-semibold text-[#05073C]">
                    <Users size={16} /> <span>Passengers</span>
                  </label>
                  <select value={searchParams.passengers} onChange={(e) => setSearchParams({ ...searchParams, passengers: parseInt(e.target.value) })} className="w-full p-3 border border-gray-300 rounded-lg">
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-center pt-4">
                <button ref={searchButtonRef} type="submit" disabled={isLoading} className="bg-[#EB662B] text-white px-16 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 flex items-center space-x-3">
                  {isLoading ? (<><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div><span>Searching...</span></>) : (<><Search size={20} /><span>Search Flights</span></>)}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12">
        {isLoading && <div className="text-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#EB662B] mx-auto"></div><p className="mt-4 text-gray-600">Searching for flights...</p></div>}
        {searchError && <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6"><div className="flex items-center"><X className="text-red-400 mr-2" size={20} /><p className="text-red-700">{searchError}</p></div></div>}

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <FlightFilterSidebar filters={filters} onFiltersChange={setFilters} isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} airlines={airlines} cities={cities} />
          </div>
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-[#05073C]">Available Flights ({filteredFlights.length})</h2>
              <button onClick={() => setIsFilterOpen(true)} className="lg:hidden flex items-center space-x-2 bg-[#05073C] text-white px-4 py-2 rounded-lg"><Filter size={20} /><span>Filters</span></button>
            </div>
            <div className="space-y-4">
              {filteredFlights.map(flight => (
                <FlightCard key={flight.id} flight={flight} onBookNow={handleBookFlight} />
              ))}
            </div>
            {filteredFlights.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4"><Plane size={64} className="mx-auto" /></div>
                <p className="text-gray-500 text-lg">No flights match your search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <FlightBookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} flight={selectedFlight} onSubmit={handleBookingSubmit} />
    </div>
  );
};

const FlightsPageWithSearchParams = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <FlightsPage />
  </Suspense>
);

export default FlightsPageWithSearchParams;