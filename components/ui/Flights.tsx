"use client";

import { useState } from "react";
import Link from "next/link";
import { Plane, Clock, MapPin, Calendar, Users, ArrowRight, Filter, ChevronDown } from "lucide-react";

interface Flight {
  id: number;
  airline: string;
  flightNumber: string;
  departure: {
    city: string;
    code: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
    date: string;
  };
  duration: string;
  price: number;
  stops: number;
  airlineLogo: string;
  discount?: number;
  featured?: boolean;
}

const FlightsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Flight data
  const flights: Flight[] = [
    {
      id: 1,
      airline: "Emirates",
      flightNumber: "EK 203",
      departure: {
        city: "Dubai",
        code: "DXB",
        time: "08:00",
        date: "15 Jun 2024"
      },
      arrival: {
        city: "London",
        code: "LHR",
        time: "12:30",
        date: "15 Jun 2024"
      },
      duration: "7h 30m",
      price: 650,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80",
      discount: 15,
      featured: true
    },
    {
      id: 2,
      airline: "Singapore Airlines",
      flightNumber: "SQ 317",
      departure: {
        city: "Singapore",
        code: "SIN",
        time: "14:20",
        date: "15 Jun 2024"
      },
      arrival: {
        city: "Sydney",
        code: "SYD",
        time: "23:55",
        date: "15 Jun 2024"
      },
      duration: "7h 35m",
      price: 520,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80",
      featured: true
    },
    {
      id: 3,
      airline: "Qatar Airways",
      flightNumber: "QR 015",
      departure: {
        city: "Doha",
        code: "DOH",
        time: "02:15",
        date: "16 Jun 2024"
      },
      arrival: {
        city: "New York",
        code: "JFK",
        time: "08:45",
        date: "16 Jun 2024"
      },
      duration: "14h 30m",
      price: 890,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80",
      discount: 10
    },
    {
      id: 4,
      airline: "Turkish Airlines",
      flightNumber: "TK 001",
      departure: {
        city: "Istanbul",
        code: "IST",
        time: "10:45",
        date: "17 Jun 2024"
      },
      arrival: {
        city: "Tokyo",
        code: "NRT",
        time: "05:30",
        date: "18 Jun 2024"
      },
      duration: "11h 45m",
      price: 720,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80"
    },
    {
      id: 5,
      airline: "British Airways",
      flightNumber: "BA 011",
      departure: {
        city: "London",
        code: "LHR",
        time: "19:30",
        date: "18 Jun 2024"
      },
      arrival: {
        city: "Dubai",
        code: "DXB",
        time: "07:15",
        date: "19 Jun 2024"
      },
      duration: "6h 45m",
      price: 580,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80",
      discount: 20
    },
    {
      id: 6,
      airline: "Etihad Airways",
      flightNumber: "EY 075",
      departure: {
        city: "Abu Dhabi",
        code: "AUH",
        time: "13:20",
        date: "20 Jun 2024"
      },
      arrival: {
        city: "Paris",
        code: "CDG",
        time: "18:40",
        date: "20 Jun 2024"
      },
      duration: "7h 20m",
      price: 480,
      stops: 0,
      airlineLogo: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=100&h=100&fit=crop&q=80",
      featured: true
    }
  ];

  const filters = [
    { id: "all", label: "All Flights" },
    { id: "nonstop", label: "Non-stop" },
    { id: "cheapest", label: "Cheapest" },
    { id: "quickest", label: "Quickest" },
    { id: "premium", label: "Premium" }
  ];

  const filteredFlights = flights.filter(flight => {
    if (activeFilter === "all") return true;
    if (activeFilter === "nonstop") return flight.stops === 0;
    if (activeFilter === "cheapest") return flight.price <= 500;
    if (activeFilter === "quickest") return flight.duration <= "8h";
    if (activeFilter === "premium") return flight.featured;
    return true;
  });

  const FlightCard: React.FC<{ flight: Flight }> = ({ flight }) => {
    const getStopsText = (stops: number) => {
      if (stops === 0) return "Non-stop";
      if (stops === 1) return "1 stop";
      return `${stops} stops`;
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Plane className="w-5 h-5 text-[#EB662B]" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{flight.airline}</h3>
                <p className="text-sm text-gray-500">{flight.flightNumber}</p>
              </div>
            </div>
            
            {/* Discount Badge */}
            {flight.discount && (
              <span className="bg-[#EB662B] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                -{flight.discount}% OFF
              </span>
            )}
            
            {/* Featured Badge */}
            {flight.featured && !flight.discount && (
              <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* Flight Route */}
          <div className="flex items-center justify-between mb-6">
            {/* Departure */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{flight.departure.time}</div>
              <div className="text-sm text-gray-600">{flight.departure.code}</div>
              <div className="text-xs text-gray-500">{flight.departure.city}</div>
            </div>

            {/* Flight Path */}
            <div className="flex-1 mx-6 relative">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>{getStopsText(flight.stops)}</span>
                <span>{flight.duration}</span>
              </div>
              <div className="relative">
                <div className="h-1 bg-gray-200 rounded-full"></div>
                <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 flex justify-between">
                  <div className="w-3 h-3 bg-[#EB662B] rounded-full"></div>
                  <div className="w-3 h-3 bg-[#EB662B] rounded-full"></div>
                </div>
                <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-[#EB662B]" />
              </div>
            </div>

            {/* Arrival */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{flight.arrival.time}</div>
              <div className="text-sm text-gray-600">{flight.arrival.code}</div>
              <div className="text-xs text-gray-500">{flight.arrival.city}</div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{flight.duration}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                <span>Economy</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{flight.departure.date}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">From</div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold text-[#EB662B]">${flight.price}</span>
                  {flight.discount && (
                    <span className="text-sm text-gray-400 line-through">
                      ${Math.round(flight.price / (1 - flight.discount / 100))}
                    </span>
                  )}
                </div>
              </div>
              <button className="bg-[#EB662B] text-white px-6 py-3 rounded-lg hover:bg-[#d3551e] transition-colors font-semibold group-hover:translate-x-1 transition-transform duration-300">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular <span className="text-[#EB662B]">Flights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Find the best flight deals to your favorite destinations around the world
          </p>
          <Link
            href="/flights"
            className="inline-flex items-center text-[#EB662B] font-semibold hover:underline text-lg group"
          >
            Explore all flights
            <svg 
              className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Quick Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="City or airport"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="City or airport"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Departure</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Select date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            <div className="flex items-end">
              <button className="w-full bg-[#EB662B] text-white font-semibold py-3 rounded-lg hover:bg-[#d3551e] transition-colors">
                Search Flights
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 space-y-4 lg:space-y-0">
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#EB662B] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-white px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>More Filters</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Additional Filters */}
        {showFilters && (
          <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stops</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none">
                  <option>Any stops</option>
                  <option>Non-stop only</option>
                  <option>1 stop or less</option>
                  <option>2 stops or less</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none">
                  <option>Any price</option>
                  <option>Under $500</option>
                  <option>$500 - $1000</option>
                  <option>Over $1000</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Airline</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none">
                  <option>All airlines</option>
                  <option>Emirates</option>
                  <option>Singapore Airlines</option>
                  <option>Qatar Airways</option>
                  <option>Turkish Airlines</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#EB662B] outline-none">
                  <option>Any duration</option>
                  <option>Under 8 hours</option>
                  <option>8 - 12 hours</option>
                  <option>Over 12 hours</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Flights Grid */}
        <div className="grid grid-cols-1 gap-6 max-w-6xl mx-auto">
          {filteredFlights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/flights"
            className="inline-block bg-[#EB662B] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View All Flight Deals
          </Link>
        </div>
        
      </div>
    </section>
  );
};

export default FlightsSection;