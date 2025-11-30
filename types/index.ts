// types/index.ts
export interface Destination {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  images: string[];
  country?: string;
  price?: number;
  rating?: number;
  duration?: string;
  highlights?: string[];
  includes?: string[];
}

export interface Hotel {
  id: number;
  name: string;
  city: string;
  COUNTRY: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  amenities: string[];
  address: string;
  phone: string;
  category: 'budget' | 'standard' | 'luxury' | 'resort';
}
export interface BookingData {
  hotel: Hotel;
  checkIn: string;
  checkOut: string;
  guests: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
  totalPrice: number;
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  specialRequests: string;
  paymentMethod: string;
}

export interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  size: string;
  capacity: number;
  beds: string;
  services: string[];
  image: string;
  category: 'standard' | 'deluxe' | 'suite';
}

export interface FilterOptions {
  country: string | number | readonly string[] | undefined;
  city: string;
  priceRange: [number, number];
  category: string;
  rating: number;
}

// types.ts
export interface Flight {
  id: number;
  airline: string;
  flightNumber: string;
  image: string;
  departure: {
    city: string;
    airport: string;
    code: string;
    time: string;
    date: string;
  };
  arrival: {
    city: string;
    airport: string;
    code: string;
    time: string;
    date: string;
  };
  duration: string;
  price: number;
  class: string;
  seats: number;
  amenities: string[];
  airlineLogo: string;
}

export interface FlightFilterOptions {
  departure: string;
  arrival: string;
  date: string;
  class: string;
  priceRange: [number, number];
  airlines: string[];
}

export interface BookingData {
  flight: Flight;
  passengers: number;
  passengerDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    passportNumber: string;
  }[];
  totalPrice: number;
}
interface HotelDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  
  onBookNow: (hotel: Hotel) => void;
  onAddToBooking?: (hotel: Hotel) => void;
}