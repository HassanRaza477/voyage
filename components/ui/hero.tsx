"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plane, Hotel, Globe, Search, MapPin, Calendar, Users } from "lucide-react";

type SearchTab = "Flights" | "Hotels" | "Tours";

export default function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("Flights");

  // State for each form
  const [flightParams, setFlightParams] = useState({ from: "", to: "", departDate: "" });
  const [hotelParams, setHotelParams] = useState({ destination: "", checkIn: "", checkOut: "" });
  const [tourParams, setTourParams] = useState({ destination: "", date: "", type: "All Tours" });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    let path = "";

    switch (activeTab) {
      case "Flights":
        path = "/flights";
        if (flightParams.from) params.set("from", flightParams.from);
        if (flightParams.to) params.set("to", flightParams.to);
        if (flightParams.departDate) params.set("date", flightParams.departDate);
        break;
      case "Hotels":
        path = "/hotels";
        if (hotelParams.destination) params.set("destination", hotelParams.destination);
        if (hotelParams.checkIn) params.set("checkin", hotelParams.checkIn);
        if (hotelParams.checkOut) params.set("checkout", hotelParams.checkOut);
        break;
      case "Tours":
        path = "/tours";
        if (tourParams.destination) params.set("destination", tourParams.destination);
        if (tourParams.date) params.set("date", tourParams.date);
        if (tourParams.type) params.set("type", tourParams.type);
        break;
    }
    router.push(`${path}?${params.toString()}`);
  };

  const renderSearchForm = () => {
    switch (activeTab) {
      case "Flights":
        return (
          <>
            {/* From Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Plane className="w-4 h-4 mr-1" /> FROM
              </label>
              <input
                type="text"
                placeholder="Departure city or airport"
                value={flightParams.from}
                onChange={(e) => setFlightParams({ ...flightParams, from: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* To Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Plane className="w-4 h-4 mr-1" /> TO
              </label>
              <input
                type="text"
                placeholder="Arrival city or airport"
                value={flightParams.to}
                onChange={(e) => setFlightParams({ ...flightParams, to: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* Date Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-1" /> DEPARTURE
              </label>
              <input
                type="date"
                value={flightParams.departDate}
                onChange={(e) => setFlightParams({ ...flightParams, departDate: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
          </>
        );
      case "Hotels":
        return (
          <>
            {/* Destination Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-1" /> DESTINATION
              </label>
              <input
                type="text"
                placeholder="Where are you going?"
                value={hotelParams.destination}
                onChange={(e) => setHotelParams({ ...hotelParams, destination: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* Check-in */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-1" /> CHECK-IN
              </label>
              <input
                type="date"
                value={hotelParams.checkIn}
                onChange={(e) => setHotelParams({ ...hotelParams, checkIn: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* Check-out */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-1" /> CHECK-OUT
              </label>
              <input
                type="date"
                value={hotelParams.checkOut}
                onChange={(e) => setHotelParams({ ...hotelParams, checkOut: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
          </>
        );
      case "Tours":
        return (
          <>
            {/* Destination Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-1" /> DESTINATION
              </label>
              <input
                type="text"
                placeholder="Where would you like to go?"
                value={tourParams.destination}
                onChange={(e) => setTourParams({ ...tourParams, destination: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* Date Input */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-1" /> TRAVEL DATES
              </label>
              <input
                type="date"
                value={tourParams.date}
                onChange={(e) => setTourParams({ ...tourParams, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              />
            </div>
            {/* Tour Type Select */}
            <div className="flex-1 text-left">
              <label className="block text-gray-600 text-sm font-semibold mb-2 flex items-center">
                <Globe className="w-4 h-4 mr-1" /> TOUR TYPE
              </label>
              <select
                value={tourParams.type}
                onChange={(e) => setTourParams({ ...tourParams, type: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] transition-all text-gray-700"
              >
                <option>All Tours</option>
                <option>Adventure Expeditions</option>
                <option>Relaxation Getaways</option>
                <option>Family Packages</option>
                <option>Luxury Experiences</option>
                <option>Cultural Immersions</option>
              </select>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/40"></div>
      <div className="relative text-center text-white px-6 max-w-6xl w-full">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              Perfect Journey
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
            Curated experiences from hidden local gems to extraordinary global adventures.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-1 border border-white/20 shadow-2xl">
          {/* Tab Controls */}
          <div className="flex justify-center p-2">
            {(["Flights", "Hotels", "Tours"] as SearchTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center justify-center px-6 py-3 text-sm font-bold transition-all duration-300 rounded-full mx-1 ${
                  activeTab === tab
                    ? "bg-white text-[#EB662B] shadow-lg"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {tab === "Flights" && <Plane className="w-5 h-5 mr-2" />}
                {tab === "Hotels" && <Hotel className="w-5 h-5 mr-2" />}
                {tab === "Tours" && <Globe className="w-5 h-5 mr-2" />}
                {tab}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl shadow-2xl flex flex-col lg:flex-row items-stretch justify-between p-6 lg:p-4 space-y-4 lg:space-y-0 lg:space-x-4 w-full"
          >
            {renderSearchForm()}
            <div className="flex items-end">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#EB662B] to-[#E04A2D] text-white font-bold px-10 py-4 rounded-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 shadow-lg w-full lg:w-auto flex items-center justify-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>SEARCH</span>
              </button>
            </div>
          </form>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-200">
          <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-green-400 rounded-full"></div><span>24/7 Customer Support</span></div>
          <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-blue-400 rounded-full"></div><span>Best Price Guarantee</span></div>
          <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-purple-400 rounded-full"></div><span>Verified Travel Guides</span></div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center"><div className="w-1 h-3 bg-white rounded-full mt-2"></div></div>
      </div>
    </section>
  );
}