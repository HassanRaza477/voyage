// lib/booking.ts
import { Hotel, Destination } from '@/types';

export interface BookingItem extends Hotel, Destination {
  type: 'hotel' | 'destination';
}

export const bookingItems: BookingItem[] = [
  {
    id: 1,
    name: "The Ritz-Carlton Bali",
    city: "Bali",
    COUNTRY: "Indonesia",
    type: 'hotel',
    description: "Luxury beachfront resort with private villas, infinity pools, and world-class spa treatments in tropical paradise.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    price: 450,
    amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Airport Shuttle"],
    address: '',
    phone: '',
    category: 'luxury',
    slug: '',
    title: '',
    images: [],
  },
  {
    id: 2,
    name: "Santorini Experience",
    city: "Cyclades",
    COUNTRY: "Greece",
    type: 'destination',
    description: "Breathtaking volcanic island with white-washed buildings, blue domes, and spectacular sunsets over the caldera.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    price: 899,
    amenities: [],
    address: '',
    phone: '',
    category: 'luxury',
    slug: '',
    title: '',
    images: [],
  }
];

export const roomTypes = [
  { value: 'standard', label: 'Standard Room', price: 0 },
  { value: 'deluxe', label: 'Deluxe Room', price: 100 },
  { value: 'suite', label: 'Luxury Suite', price: 250 },
  { value: 'villa', label: 'Private Villa', price: 500 }
];

export const nationalities = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
  'France', 'Japan', 'South Korea', 'Singapore', 'India', 'Other'
];

export const calculateTotal = (
  selectedItem: BookingItem,
  formData: {
    checkInDate: string;
    checkOutDate: string;
    rooms: number;
    roomType: string;
    travelers: number;
  }
) => {
  let total = selectedItem.price;

  if (selectedItem.type === 'hotel') {
    const roomExtra = roomTypes.find(room => room.value === formData.roomType)?.price || 0;
    total += roomExtra;

    const checkIn = new Date(formData.checkInDate);
    const checkOut = new Date(formData.checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) || 1;
    total = total * formData.rooms * nights;
  } else {
    total = total * formData.travelers;
  }

  return total;
};

export const getProgressWidth = (currentStep: number) => {
  return `${(currentStep - 1) * 25}%`;
};

export const formatDate = (dateString: string) => {
  if (!dateString) return 'Not selected';
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getNightsCount = (checkInDate: string, checkOutDate: string) => {
  if (!checkInDate || !checkOutDate) return 0;
  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);
  return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
};
