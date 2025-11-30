// lib/api.ts
import { Destination, Hotel } from "@/types";

const BASE_URL = "https://en.wikivoyage.org/api/rest_v1/page/summary";

// High-quality Unsplash images for destinations
const destinationImages: { [key: string]: string } = {
  'paris': 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'tokyo': 'https://images.unsplash.com/photo-1540959733332-8ab4a6bdf218?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'new-york-city': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'istanbul': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'bangkok': 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'bali': 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  'santorini': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
};

// Fallback destinations with guaranteed images
const fallbackDestinations: Destination[] = [
  {
    slug: "paris",
    title: "Paris, France",
    description: "The City of Light, famous for its art, fashion, gastronomy and culture. Home to the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral.",
    image: destinationImages.paris,
    country: "France",
    price: 899,
    rating: 4.8,
    id: "",
    images: []
  },
  {
    slug: "tokyo",
    title: "Tokyo, Japan",
    description: "A vibrant metropolis blending ultramodern and traditional, from neon-lit skyscrapers to historic temples.",
    image: destinationImages.tokyo,
    country: "Japan",
    price: 1199,
    rating: 4.9,
    id: "",
    images: []
  },
  {
    slug: "dubai",
    title: "Dubai, UAE",
    description: "Luxurious desert city known for ultramodern architecture, luxury shopping, and vibrant nightlife.",
    image: destinationImages.dubai,
    country: "United Arab Emirates",
    price: 1499,
    rating: 4.7,
    id: "",
    images: []
  },
  {
    slug: "new-york-city",
    title: "New York City, USA",
    description: "The Big Apple - famous for Broadway, Central Park, and iconic landmarks like Times Square and Statue of Liberty.",
    image: destinationImages['new-york-city'],
    country: "United States",
    price: 999,
    rating: 4.6,
    id: "",
    images: []
  },
  {
    slug: "london",
    title: "London, UK",
    description: "Historic capital featuring Buckingham Palace, the London Eye, and world-class museums and theaters.",
    image: destinationImages.london,
    country: "United Kingdom",
    price: 799,
    rating: 4.5,
    id: "",
    images: []
  },
  {
    slug: "istanbul",
    title: "Istanbul, Turkey",
    description: "City straddling Europe and Asia, rich with Byzantine and Ottoman architecture like Hagia Sophia and Blue Mosque.",
    image: destinationImages.istanbul,
    country: "Turkey",
    price: 699,
    rating: 4.7,
    id: "",
    images: []
  }
];

export async function fetchDestinations(): Promise<Destination[]> {
  try {
    console.log('Fetching destinations from Wikivoyage API...');
    const cities = ["Paris", "Tokyo", "Dubai", "New_York_City", "London", "Istanbul"];

    const destinations = await Promise.all(
      cities.map(async (city) => {
        try {
          const res = await fetch(`${BASE_URL}/${city}`, {
            next: { revalidate: 3600 }
          });
          
          if (!res.ok) throw new Error(`Failed to fetch ${city}: ${res.status}`);
          
          const json = await res.json();
          const slug = city.toLowerCase().replace(/_/g, "-");
          
          return {
            slug,
            title: json.title || city.replace(/_/g, " "),
            description: json.description || json.extract || "Explore this amazing destination with rich culture and beautiful landscapes.",
            image: json.thumbnail?.source || destinationImages[slug] || getRandomUnsplashImage(),
            country: getCountryFromCity(city),
            price: getRandomPrice(),
            rating: getRandomRating()
          };
        } catch (error) {
          console.warn(`Failed to fetch ${city}:`, error);
          // Return fallback for this specific city
          const slug = city.toLowerCase().replace(/_/g, "-");
          const fallback = fallbackDestinations.find(d => d.slug === slug);
          return fallback || {
            ...fallbackDestinations[0],
            slug,
            title: city.replace(/_/g, " "),
            image: destinationImages[slug] || getRandomUnsplashImage()
          };
        }
      })
    );

    console.log('Successfully fetched destinations with images');
    return destinations;

  } catch (error) {
    console.error('Error fetching destinations, using fallback data:', error);
    return fallbackDestinations;
  }
}

export async function fetchDestination(slug: string | undefined | null): Promise<Destination | null> {
  try {
    // Comprehensive slug validation
    if (!slug || typeof slug !== 'string' || slug.trim().length === 0) {
      console.error('Invalid or missing slug provided:', slug);
      return getFallbackDestination(slug || 'unknown');
    }

    const safeSlug = slug.trim();
    const city = safeSlug.replace(/-/g, "_");
    
    try {
      const res = await fetch(`${BASE_URL}/${city}`, {
        next: { revalidate: 3600 }
      });
      
      if (!res.ok) throw new Error('Destination not found');
      
      const json = await res.json();

      return {
        slug: safeSlug,
        title: json.title || safeSlug.replace(/-/g, " "),
        description: json.extract || json.description || "Explore this amazing destination.",
        image: json.thumbnail?.source || destinationImages[safeSlug] || getRandomUnsplashImage(),
        country: getCountryFromCity(city),
        price: getRandomPrice(),
        rating: getRandomRating()
      };
    } catch (apiError) {
      console.warn(`API error for ${city}, using fallback:`, apiError);
      return getFallbackDestination(safeSlug);
    }
  } catch (error) {
    console.error(`Error fetching destination ${slug}:`, error);
    return getFallbackDestination(slug || 'unknown');
  }
}

// Helper function to get fallback destination
function getFallbackDestination(slug: string): Destination | null {
  const fallback = fallbackDestinations.find(d => d.slug === slug);
  if (fallback) {
    return fallback;
  }
  
  // If no exact match, create a fallback
  const title = slug.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');

  return {
    id: slug,
    slug,
    title,
    description: `Discover the amazing destination of ${title}. Experience rich culture, beautiful landscapes, and unforgettable adventures.`,
    image: destinationImages[slug] || getRandomUnsplashImage(),
    country: "Various Countries",
    price: getRandomPrice(),
    rating: getRandomRating(),
    images: []
  };
}

// Helper functions
function getCountryFromCity(city: string): string {
  const cityCountryMap: { [key: string]: string } = {
    'Paris': 'France',
    'Tokyo': 'Japan',
    'Dubai': 'United Arab Emirates',
    'New_York_City': 'United States',
    'London': 'United Kingdom',
    'Istanbul': 'Turkey'
  };
  return cityCountryMap[city] || 'Various Countries';
}

function getRandomPrice(): number {
  return Math.floor(Math.random() * 1000) + 500;
}

function getRandomRating(): number {
  return parseFloat((4 + Math.random() * 1).toFixed(1));
}

function getRandomUnsplashImage(): string {
  const images = [
    'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1540959733332-8ab4a6bdf218?ixlib=rb-4.0.3&w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&w=800&h=600&fit=crop'
  ];
  return images[Math.floor(Math.random() * images.length)];
}



// ✅ New Hotel API integration
export async function fetchHotels(city: string = "Paris"): Promise<Hotel[]> {
  try {
    const response = await fetch(
      `https://api.hotelapi.co/api/v1/hotels?query=${encodeURIComponent(city)}&count=9`
    );

    if (!response.ok) throw new Error("Failed to fetch hotels");
    const data = await response.json();

    // Map data to match your app’s structure
    return data?.data?.map((h: any) => ({
      slug: h.hotel_id?.toString() || h.name.replace(/\s+/g, "-").toLowerCase(),
      title: h.name,
      description: h.description || "No description available.",
      image: h.image || "https://via.placeholder.com/800x600?text=Hotel",
      price: h.price || 0,
      rating: h.stars || 4,
      location: h.address?.city || city,
      country: h.address?.country || "",
      amenities: h.amenities || [],
    })) || [];
  } catch (error) {
    console.error("Error fetching hotels:", error);
    return [];
  }
}

