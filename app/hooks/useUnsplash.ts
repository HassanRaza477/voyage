// hooks/useUnsplash.ts
import { useState, useEffect } from 'react';

const UNSPLASH_ACCESS_KEY = 'BTBDBS44NmCkDJpd8KvI-ejFYPz2BMU54VSlzNJ0Yeg';

interface UnsplashItem {
  id: number;
  query: string;
  altText: string;
  [key: string]: any; // Allow other properties
}

interface UnsplashResult extends UnsplashItem {
  imageUrl: string;
}

export const useUnsplashImages = (queries: UnsplashItem[]) => {
  const [data, setData] = useState<UnsplashResult[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    try {
      const dataWithImages = await Promise.all(
        queries.map(async (item) => {
          try {
            const response = await fetch(
              `https://api.unsplash.com/photos/random?query=${encodeURIComponent(item.query)}&client_id=${UNSPLASH_ACCESS_KEY}`
            );
            
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const imageData = await response.json();
            return {
              ...item,
              imageUrl: imageData.urls?.regular || getFallbackImage(item.query),
              altText: imageData.alt_description || item.altText
            };
          } catch (error) {
            console.error(`Error fetching image for ${item.query}:`, error);
            return {
              ...item,
              imageUrl: getFallbackImage(item.query),
              altText: item.altText
            };
          }
        })
      );
      
      setData(dataWithImages);
    } catch (error) {
      console.error('Error fetching Unsplash images:', error);
      const fallbackData = queries.map(item => ({
        ...item,
        imageUrl: getFallbackImage(item.query),
        altText: item.altText
      }));
      setData(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  const getFallbackImage = (query: string) => {
    const fallbacks: { [key: string]: string } = {
      "safari": "https://images.unsplash.com/photo-1596707323531-9f22496a7d25?w=600&h=400&fit=crop&q=80",
      "beach": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop&q=80",
      "city": "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop&q=80",
      "cruise": "https://images.unsplash.com/photo-1544458514-63318f77245b?w=600&h=400&fit=crop&q=80",
      "museum": "https://images.unsplash.com/photo-1579783900882-c0d3ce7ddd2f?w=600&h=400&fit=crop&q=80",
      "food": "https://images.unsplash.com/photo-1555939593-585f52ae9f6b?w=600&h=400&fit=crop&q=80",
      "hiking": "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop&q=80",
      "default": "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=600&h=400&fit=crop&q=80"
    };
    
    return fallbacks[query.toLowerCase()] || fallbacks.default;
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return { data, loading, refetch: fetchImages };
};