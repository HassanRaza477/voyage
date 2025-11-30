"use client";
import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { useRouter } from "next/navigation";

interface Tour {
  id: number;
  location: string;
  country: string;
  title: string;
  rating: number;
  reviews: number;
  duration: string;
  price: number;
  imageUrl: string;
  altText: string;
}

const PopularToursSection: React.FC = () => {
  const [popularTours, setPopularTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  const handleClick = () => {
    router.push("/tours"); // Navigate to Hotels page
  };

  // Static data with working image URLs
  const getStaticTours = (): Tour[] => [
    { 
      id: 1, 
      location: "Arizona, USA", 
      country: "USA", 
      title: "Antelope Canyon - Light Beam Tour Slot", 
      rating: 4.9, 
      reviews: 301, 
      duration: "3 hours", 
      price: 120.00, 
      imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&h=300&q=80", 
      altText: "Antelope Canyon light beam" 
    },
    { 
      id: 2, 
      location: "Maui, Hawaii", 
      country: "USA", 
      title: "Molokini Crater & Turtle Town Snorkel", 
      rating: 4.8, 
      reviews: 243, 
      duration: "5 hours", 
      price: 225.00, 
      imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=400&h=300&q=80", 
      altText: "Molokini Crater aerial view" 
    },
    { 
      id: 3, 
      location: "London, UK", 
      country: "UK", 
      title: "Westminster Abbey Admission Ticket", 
      rating: 4.7, 
      reviews: 198, 
      duration: "2 hours", 
      price: 45.00, 
      imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&h=300&q=80", 
      altText: "Westminster Abbey interior" 
    },
    { 
      id: 4, 
      location: "Oahu, Hawaii", 
      country: "USA", 
      title: "Kualoa Ranch - Jurassic Valley Zipline", 
      rating: 4.9, 
      reviews: 412, 
      duration: "3 hours", 
      price: 175.00, 
      imageUrl: "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=400&h=300&q=80", 
      altText: "Kualoa Ranch mountains" 
    },
  ];

  useEffect(() => {
    // Directly set static data
    setPopularTours(getStaticTours());
    setLoading(false);
  }, []);

  const TourCard: React.FC<{ tour: Tour }> = ({ tour }) => {
    return (
      <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100">
        {/* Image Section */}
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={tour.imageUrl}
            alt={tour.altText}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              // Fallback agar image load na ho
              e.currentTarget.src = `https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=${encodeURIComponent(tour.location)}`;
              e.currentTarget.alt = "Fallback image for " + tour.location;
            }}
            onLoad={() => console.log('Image loaded:', tour.imageUrl)}
            onErrorCapture={() => console.log('Image failed:', tour.imageUrl)}
          />
        </div>

        {/* Content Section */}
        <div className="p-4">
          {/* Location & Title */}
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-1">
              {tour.location}
            </p>
            <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
              {tour.title}
            </h3>
          </div>

          {/* Rating Section */}
          <div className="flex items-center text-xs text-gray-600 mb-3">
            <Star className="w-3.5 h-3.5 text-[#FFC107] fill-[#FFC107] mr-1" />
            <span className="font-semibold mr-1">{tour.rating.toFixed(1)}</span>
            <span className="text-gray-400">({tour.reviews})</span>
          </div>

          {/* Price & Duration */}
          <div className="flex justify-between items-center pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              {tour.duration}
            </span>
            <span className="text-sm font-bold text-gray-800">
              From <span className="text-[#EB662B]">${tour.price.toFixed(2)}</span>
            </span>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Popular Tours
            </h2>
            <p className="text-gray-600 mt-2">Loading amazing tours...</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-gray-200 rounded-xl animate-pulse h-80"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular Tours
          </h2>
          <p className="text-gray-600 mt-2">
            Discover amazing experiences around the world
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        {/* Simple See All Button */}
        <div className="text-center mt-8">
          <button className="bg-[#EB662B] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#d3551e] transition-colors" onClick={handleClick}>
            See All Tours
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularToursSection;