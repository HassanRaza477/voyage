"use client";
import React, { useState } from 'react';
import { Star, Plus, Send } from 'lucide-react';
import Image from 'next/image';

// --- 1. Data for Reviews and Avatars ---

interface Review {
  id: number;
  avatarUrl: string;
  name: string;
  role: string;
  ratingText: string;
  reviewText: string;
  rating: number;
  gender: 'male' | 'female';
}

const initialCustomerReviews: Review[] = [
  {
    id: 1,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
    name: "John Smith",
    role: "Traveler",
    ratingText: "Excellent Service!",
    reviewText: "I had an an amazing experience with this company. The service was top-notch, and the staff was incredibly friendly. I highly recommend them!",
    rating: 5,
    gender: 'male'
  },
  {
    id: 2,
    avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=256&h=256&q=80",
    name: "Emily White",
    role: "Explorer",
    ratingText: "Unforgettable Journey!",
    reviewText: "From booking to the actual trip, everything was seamless. The guides were knowledgeable and passionate. Truly an unforgettable journey.",
    rating: 5,
    gender: 'female'
  },
  {
    id: 3,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80",
    name: "David Chen",
    role: "Adventurer",
    ratingText: "Highly Professional!",
    reviewText: "The team handled all the logistics perfectly. It was a challenging trip, but their professionalism made it enjoyable and safe. Five stars!",
    rating: 5,
    gender: 'male'
  },
  {
    id: 4,
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&h=256&q=80",
    name: "Sarah Lee",
    role: "Wanderer",
    ratingText: "Amazing Experience!",
    reviewText: "I've travelled with many companies, but Tourz stands out. Their attention to detail and customer care is exceptional. Can't wait for my next trip!",
    rating: 5,
    gender: 'female'
  },
  {
    id: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
    name: "Michael Brown",
    role: "Tourist",
    ratingText: "Great Value for Money!",
    reviewText: "The package offered great value for money. Everything was as described, and I had a fantastic time without any hidden costs. Recommended!",
    rating: 4,
    gender: 'male'
  },
];

// --- 2. Main Component ---

const CustomerReviewsSection: React.FC = () => {
  const [customerReviews, setCustomerReviews] = useState<Review[]>(initialCustomerReviews);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    role: 'Traveler',
    reviewText: '',
    rating: 5,
    gender: 'male' as 'male' | 'female'
  });

  const currentReview = customerReviews[activeIndex];

  // Gender-based avatar URLs from Unsplash
  const getAvatarByGender = (gender: 'male' | 'female') => {
    const maleAvatars = [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=256&h=256&q=80"
    ];
    
    const femaleAvatars = [
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80"
    ];

    const avatars = gender === 'male' ? maleAvatars : femaleAvatars;
    return avatars[Math.floor(Math.random() * avatars.length)];
  };

  // Add new review function
  const handleAddReview = () => {
    if (newReview.name.trim() && newReview.reviewText.trim()) {
      const review: Review = {
        id: customerReviews.length + 1,
        avatarUrl: getAvatarByGender(newReview.gender),
        name: newReview.name,
        role: newReview.role,
        ratingText: "Great Experience!",
        reviewText: newReview.reviewText,
        rating: newReview.rating,
        gender: newReview.gender
      };

      setCustomerReviews([...customerReviews, review]);
      setNewReview({ 
        name: '', 
        role: 'Traveler', 
        reviewText: '', 
        rating: 5, 
        gender: 'male' 
      });
      setShowReviewForm(false);
      setActiveIndex(customerReviews.length); // Show the new review
    }
  };

  // Star rating component
  const StarRating = ({ rating, onRate }: { rating: number; onRate?: (rating: number) => void }) => {
    return (
      <div className="flex justify-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRate?.(star)}
            className={`${onRate ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
          >
            <Star
              className={`w-5 h-5 ${
                star <= rating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-[#EB662B]">Customers Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Join thousands of satisfied travelers who have experienced the world with us
          </p>
          
          {/* Add Review Button */}
          <button
            onClick={() => setShowReviewForm(true)}
            className="bg-[#EB662B] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2 mx-auto"
          >
            <Plus className="w-5 h-5" />
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Review Display */}
          <div className="relative">
            {/* Main Review Card */}
            <div className="relative bg-white pt-20 pb-8 px-8 rounded-2xl shadow-2xl text-center border border-gray-100">
              
              {/* Large Orange Quote Icon */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#EB662B] w-24 h-24 rounded-full flex items-center justify-center shadow-2xl">
                <span className="text-white text-6xl font-serif leading-none relative top-1">"</span>
              </div>

              {/* Rating Stars */}
              <div className="mb-4">
                <StarRating rating={currentReview.rating} />
              </div>

              {/* Review Content */}
              <p className="text-[#EB662B] font-bold text-xl mb-4">
                {currentReview.ratingText}
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6 font-medium">
                "{currentReview.reviewText}"
              </p>
              
              {/* Reviewer Info */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
                  <Image
                    src={currentReview.avatarUrl}
                    alt={currentReview.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="text-left">
                  <p className="text-gray-900 font-bold text-lg">{currentReview.name}</p>
                  <p className="text-gray-500 text-sm">{currentReview.role}</p>
                </div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-8 space-x-3">
              {customerReviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex 
                      ? 'bg-[#EB662B] w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Show review ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Add Review Form or Statistics */}
          <div className="space-y-8">
            {showReviewForm ? (
              /* Review Form */
              <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Share Your Experience</h3>
                
                <div className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      value={newReview.name}
                      onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none transition-all duration-300"
                      placeholder="Enter your name"
                    />
                  </div>

                  {/* Gender Selection */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Gender</label>
                    <div className="flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setNewReview({...newReview, gender: 'male'})}
                        className={`flex-1 py-3 rounded-xl border-2 transition-all duration-300 ${
                          newReview.gender === 'male' 
                            ? 'border-[#EB662B] bg-orange-50 text-[#EB662B] font-semibold' 
                            : 'border-gray-300 text-gray-600 hover:border-gray-400'
                        }`}
                      >
                        Male
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewReview({...newReview, gender: 'female'})}
                        className={`flex-1 py-3 rounded-xl border-2 transition-all duration-300 ${
                          newReview.gender === 'female' 
                            ? 'border-[#EB662B] bg-orange-50 text-[#EB662B] font-semibold' 
                            : 'border-gray-300 text-gray-600 hover:border-gray-400'
                        }`}
                      >
                        Female
                      </button>
                    </div>
                  </div>

                  {/* Role Selection */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">You are a</label>
                    <select
                      value={newReview.role}
                      onChange={(e) => setNewReview({...newReview, role: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none transition-all duration-300"
                    >
                      <option>Traveler</option>
                      <option>Explorer</option>
                      <option>Adventurer</option>
                      <option>Tourist</option>
                      <option>Wanderer</option>
                    </select>
                  </div>

                  {/* Star Rating */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Your Rating</label>
                    <StarRating 
                      rating={newReview.rating} 
                      onRate={(rating) => setNewReview({...newReview, rating})} 
                    />
                    <p className="text-center text-gray-600 text-sm mt-2">
                      {newReview.rating} out of 5 stars
                    </p>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Your Review</label>
                    <textarea
                      value={newReview.reviewText}
                      onChange={(e) => setNewReview({...newReview, reviewText: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none transition-all duration-300 resize-none"
                      placeholder="Tell us about your experience..."
                    />
                  </div>

                  {/* Form Actions */}
                  <div className="flex space-x-4">
                    <button
                      onClick={handleAddReview}
                      disabled={!newReview.name.trim() || !newReview.reviewText.trim()}
                      className="flex-1 bg-[#EB662B] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#d3551e] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>Submit Review</span>
                    </button>
                    <button
                      onClick={() => setShowReviewForm(false)}
                      className="flex-1 bg-gray-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-gray-600 transition-all duration-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Statistics Cards */
              <>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center">
                    <div className="text-3xl font-bold text-[#EB662B] mb-2">4.9/5</div>
                    <div className="text-gray-600">Average Rating</div>
                    <div className="flex justify-center mt-2">
                      <StarRating rating={5} />
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center">
                    <div className="text-3xl font-bold text-[#EB662B] mb-2">2K+</div>
                    <div className="text-gray-600">Happy Travelers</div>
                  </div>
                </div>
                
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Why Travelers Love Us</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#EB662B] rounded-full"></div>
                      <span>Professional & Friendly Guides</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#EB662B] rounded-full"></div>
                      <span>Best Price Guarantee</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#EB662B] rounded-full"></div>
                      <span>24/7 Customer Support</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#EB662B] rounded-full"></div>
                      <span>Flexible Cancellation Policy</span>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-6">Trusted by travelers worldwide</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Verified Reviews</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>100% Real Travelers</span>
            </div>
            <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>No Fake Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviewsSection;