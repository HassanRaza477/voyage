"use client";

import { useState } from "react";
import Link from "next/link";

// Types define karo
interface Activity {
  title: string;
  image: string;
  altText: string;
  query: string;
}

const activityData: Activity[] = [
  { 
    title: "Cruises", 
    query: "cruise ship travel",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&q=80",
    altText: "Luxury cruise ship sailing in ocean"
  },
  { 
    title: "Beach Tours", 
    query: "tropical beach paradise",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&q=80",
    altText: "Beautiful tropical beach with palm trees"
  },
  { 
    title: "City Tours", 
    query: "city tour urban",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop&q=80",
    altText: "City skyline at night"
  },
  { 
    title: "Museum Tour", 
    query: "museum art gallery",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&h=400&fit=crop&q=80", // Changed image URL
    altText: "Art museum with sculptures"
  },
  { 
    title: "Food Tours", 
    query: "food culinary dining",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
    altText: "Delicious food spread"
  },
  { 
    title: "Hiking", 
    query: "hiking mountain adventure",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
    altText: "Hiking in mountains with scenic view"
  },
];

export default function PopularThingsSection() {
  const [activities, setActivities] = useState<Activity[]>(activityData);
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({});

  // Fallback images agar koi image load na ho
  const fallbackImages: {[key: string]: string} = {
    "Cruises": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&q=80",
    "Beach Tours": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&q=80",
    "City Tours": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop&q=80",
    "Museum Tour": "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&h=400&fit=crop&q=80", // Alternative museum image
    "Food Tours": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop&q=80",
    "Hiking": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
  };

  const handleImageError = (title: string) => {
    console.log(`Image failed to load for: ${title}`);
    setImageErrors(prev => ({
      ...prev,
      [title]: true
    }));
  };

  const getImageSrc = (activity: Activity) => {
    if (imageErrors[activity.title]) {
      return fallbackImages[activity.title] || `https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=${encodeURIComponent(activity.title)}`;
    }
    return activity.image;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular Things To Do
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover unforgettable experiences and activities for your next adventure
          </p>
          <Link
            href="/activites"
            className="inline-flex items-center text-[#EB662B] font-semibold hover:underline text-lg group"
          >
            Explore all activities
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {activities.map((activity, index) => (
            <Link
              key={index}
              href="/activities"
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 block"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={getImageSrc(activity)}
                  alt={activity.altText}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  onError={() => handleImageError(activity.title)}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    {activity.title}
                  </h3>
                  <div className="flex items-center opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <span className="text-sm font-medium">Explore now</span>
                    <svg 
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/activites"
            className="inline-block bg-[#EB662B] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View All Activities
          </Link>
        </div>
      </div>
    </section>
  );
}