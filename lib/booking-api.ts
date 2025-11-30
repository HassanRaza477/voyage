// lib/booking-api.ts
import { BookingData, BookingFormData } from '@/types';

// In a real app, this would be a database
let bookings: BookingData[] = [];

export async function createBooking(
  type: 'destination' | 'hotel',
  itemSlug: string,
  itemName: string,
  itemImage: string,
  basePrice: number,
  formData: BookingFormData
): Promise<BookingData> {
  try {
    // Generate unique booking ID
    const bookingId = `BK${Date.now()}${Math.random().toString(36).substr(2, 9)}`.toUpperCase();
    
    // Calculate total price
    const nights = formData.checkOut && formData.checkIn 
      ? Math.ceil((new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 60 * 60 * 24))
      : 1;
    
    const totalPrice = type === 'hotel' 
      ? basePrice * nights * formData.rooms
      : basePrice * formData.guests;

    const booking: BookingData = {
      type,
      itemId: itemSlug,
      itemSlug,
      itemName,
      itemImage,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: formData.guests,
      rooms: formData.rooms || 1,
      totalPrice,
      userInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        specialRequests: formData.specialRequests,
      },
      paymentMethod: formData.paymentMethod,
      status: 'confirmed', // In real app, this would be 'pending' until payment
      bookingDate: new Date().toISOString(),
      bookingId,
    };

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Store booking (in real app, this would be a database)
    bookings.push(booking);
    
    console.log(`✅ Booking created: ${bookingId} for ${itemName}`);
    return booking;
    
  } catch (error) {
    console.error('❌ Error creating booking:', error);
    throw new Error('Failed to create booking');
  }
}

export async function getBooking(bookingId: string): Promise<BookingData | null> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return bookings.find(booking => booking.bookingId === bookingId) || null;
  } catch (error) {
    console.error('Error fetching booking:', error);
    return null;
  }
}

export async function getUserBookings(email: string): Promise<BookingData[]> {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return bookings.filter(booking => booking.userInfo.email === email);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    return [];
  }
}