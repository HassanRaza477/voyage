"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, MapPin, Heart, Wifi, Car, Utensils, Waves } from "lucide-react";

interface Hotel {
    id: number;
    name: string;
    location: string;
    country: string;
    rating: number;
    reviews: number;
    price: number;
    imageUrl: string;
    altText: string;
    amenities: string[];
    discount?: number;
    featured?: boolean;
}

const PopularHotelsSection = () => {
    const [favoriteHotels, setFavoriteHotels] = useState<number[]>([]);

    // Hotels data with direct image URLs
    const hotels: Hotel[] = [
        {
            id: 1,
            name: "Burj Al Arab",
            location: "Dubai",
            country: "UAE",
            rating: 4.9,
            reviews: 2847,
            price: 899,
            imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop&q=80",
            altText: "Luxury Burj Al Arab hotel in Dubai",
            amenities: ["Free WiFi", "Pool", "Spa", "Beach Access"],
            discount: 15,
            featured: true
        },
        {
            id: 2,
            name: "Marina Bay Sands",
            location: "Singapore",
            country: "Singapore",
            rating: 4.8,
            reviews: 1923,
            price: 450,
            imageUrl: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&fit=crop&q=80",
            altText: "Marina Bay Sands infinity pool and skyline",
            amenities: ["Infinity Pool", "Casino", "Spa", "Shopping"],
            featured: true
        },
        {
            id: 3,
            name: "The Ritz Carlton",
            location: "Bali",
            country: "Indonesia",
            rating: 4.9,
            reviews: 1567,
            price: 320,
            imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&q=80",
            altText: "Luxury resort in Bali with private pool",
            amenities: ["Private Pool", "Spa", "Beachfront", "Fine Dining"],
            discount: 10
        },
        {
            id: 4,
            name: "Hotel Plaza Athénée",
            location: "Paris",
            country: "France",
            rating: 4.7,
            reviews: 892,
            price: 650,
            imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop&q=80",
            altText: "Luxury hotel in Paris with Eiffel Tower view",
            amenities: ["Eiffel Tower View", "Spa", "Fine Dining", "Concierge"]
        },
        {
            id: 5,
            name: "Mandarin Oriental",
            location: "Bangkok",
            country: "Thailand",
            rating: 4.8,
            reviews: 1345,
            price: 280,
            imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80",
            altText: "Luxury hotel in Bangkok",
            amenities: ["River View", "Spa", "Pool", "Butler Service"],
            discount: 20
        },
        {
            id: 6,
            name: "Four Seasons Resort",
            location: "Bora Bora",
            country: "French Polynesia",
            rating: 4.9,
            reviews: 978,
            price: 1200,
            imageUrl: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&h=400&fit=crop&q=80",
            altText: "Overwater bungalows in Bora Bora",
            amenities: ["Overwater Bungalow", "Snorkeling", "Spa", "Private Chef"],
            featured: true
        }
    ];

    const toggleFavorite = (hotelId: number) => {
        setFavoriteHotels(prev =>
            prev.includes(hotelId)
                ? prev.filter(id => id !== hotelId)
                : [...prev, hotelId]
        );
    };

    const getAmenityIcon = (amenity: string) => {
        switch (amenity) {
            case "Free WiFi":
                return <Wifi className="w-4 h-4" />;
            case "Pool":
                return <Waves className="w-4 h-4" />;
            case "Spa":
                return <span className="text-xs">💆</span>;
            case "Beach Access":
                return <span className="text-xs">🏖️</span>;
            case "Parking":
                return <Car className="w-4 h-4" />;
            case "Fine Dining":
                return <Utensils className="w-4 h-4" />;
            default:
                return <span className="text-xs">⭐</span>;
        }
    };

    const HotelCard: React.FC<{ hotel: Hotel }> = ({ hotel }) => {
        const [imgError, setImgError] = useState(false);

        const fallbackImages: { [key: string]: string } = {
            "hotel1": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80",
            "hotel2": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop&q=80",
            "hotel3": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&q=80",
            "default": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80"
        };

        const getImageSrc = () => {
            if (imgError) {
                return fallbackImages[`hotel${hotel.id}`] || fallbackImages.default;
            }
            return hotel.imageUrl;
        };

        return (
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer border border-gray-100">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={getImageSrc()}
                        alt={hotel.altText}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        onError={() => setImgError(true)}
                    />

                    {/* Favorite Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(hotel.id);
                        }}
                        className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${favoriteHotels.includes(hotel.id)
                                ? 'bg-red-500 text-white'
                                : 'bg-white/90 text-gray-600 hover:bg-white'
                            }`}
                    >
                        <Heart
                            className={`w-5 h-5 ${favoriteHotels.includes(hotel.id) ? 'fill-current' : ''}`}
                        />
                    </button>

                    {/* Discount Badge */}
                    {hotel.discount && (
                        <div className="absolute top-3 left-3">
                            <span className="bg-[#EB662B] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                -{hotel.discount}% OFF
                            </span>
                        </div>
                    )}

                    {/* Featured Badge */}
                    {hotel.featured && (
                        <div className={`absolute top-3 ${hotel.discount ? 'left-20' : 'left-3'}`}>
                            <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                                Featured
                            </span>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-5">
                    {/* Location */}
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{hotel.location}, {hotel.country}</span>
                    </div>

                    {/* Hotel Name */}
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#EB662B] transition-colors duration-300">
                        {hotel.name}
                    </h3>

                    {/* Rating and Reviews */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-1">
                            <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                <span className="ml-1 font-semibold text-gray-900">{hotel.rating}</span>
                            </div>
                            <span className="text-gray-500 text-sm">({hotel.reviews} reviews)</span>
                        </div>
                    </div>

                    {/* Amenities */}
                    <div className="flex items-center gap-3 mb-4">
                        {hotel.amenities.slice(0, 3).map((amenity, index) => (
                            <div key={index} className="flex items-center text-gray-500 text-xs">
                                {getAmenityIcon(amenity)}
                                <span className="ml-1 hidden sm:inline">{amenity}</span>
                            </div>
                        ))}
                        {hotel.amenities.length > 3 && (
                            <span className="text-gray-400 text-xs">+{hotel.amenities.length - 3} more</span>
                        )}
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                            <span className="text-sm text-gray-500">Starting from</span>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-2xl font-bold text-[#EB662B]">${hotel.price}</span>
                                <span className="text-gray-500 text-sm">/night</span>
                                {hotel.discount && (
                                    <span className="text-sm text-gray-400 line-through">
                                        ${Math.round(hotel.price / (1 - hotel.discount / 100))}
                                    </span>
                                )}
                            </div>
                        </div>
                        <button className="bg-[#EB662B] text-white px-4 py-2 rounded-lg hover:bg-[#d3551e] transition-colors text-sm font-semibold">
                            View Deal
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Popular <span className="text-[#EB662B]">Hotels</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Discover the world's most luxurious and comfortable stays for your next vacation
                    </p>
                    <Link
                        href="/hotels"
                        className="inline-flex items-center text-[#EB662B] font-semibold hover:underline text-lg group"
                    >
                        Explore all hotels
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

                {/* Hotels Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {hotels.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-12">
                    <Link
                        href="/hotels"
                        className="inline-block bg-[#EB662B] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        View All Hotels
                    </Link>
                </div>

                {/* Features Banner */}
                <div className="mt-16 bg-gradient-to-r from-[#EB662B] to-orange-500 rounded-2xl p-8 text-white">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                                <span className="text-xl">🏆</span>
                            </div>
                            <h3 className="font-bold text-lg mb-2">Best Price Guarantee</h3>
                            <p className="text-white/90 text-sm">Find a lower price? We'll match it and give you discount.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                                <span className="text-xl">🔒</span>
                            </div>
                            <h3 className="font-bold text-lg mb-2">Secure Booking</h3>
                            <p className="text-white/90 text-sm">Your personal and payment info is always protected.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                                <span className="text-xl">⭐</span>
                            </div>
                            <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
                            <p className="text-white/90 text-sm">Round-the-clock assistance for your travel needs.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PopularHotelsSection;