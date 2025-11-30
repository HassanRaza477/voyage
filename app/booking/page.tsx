'use client'
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Hotel, CreditCard, User, Mail, Phone, Lock, Plane, Globe, CheckCircle, ChevronRight } from 'lucide-react';

interface Hotel {
  id: number;
  name: string;
  city: string;
  COUNTRY: string;
  description?: string;
  price: number;
  rating?: number;
  image: string;
  amenities?: string[];
  address?: string;
  phone?: string;
  category?: string;
  type: 'hotel';
}

interface Destination {
  id: number;
  name: string;
  location: string;
  country: string;
  description?: string;
  price: number;
  rating?: number;
  image: string;
  duration?: string;
  highlights?: string[];
  category?: string;
  type: 'destination';
}

interface Flight {
  id: number;
  airline: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  duration: string;
  type: 'flight';
  image: string;
  name: string;
}

type BookingItem = Hotel | Destination | Flight;

interface BookingData {
  cart: BookingItem[];
  details: {
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    travelDate?: string;
    passengers?: number;
  };
  summary: {
    total: number;
    taxes: number;
    serviceCharge: number;
    grandTotal: number;
  };
}

const BookingPage = () => {
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    zipCode: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    specialRequests: ''
  });

  useEffect(() => {
    setIsClient(true);
    const savedBookingData = localStorage.getItem('bookingData');
    if (savedBookingData) {
      setBookingData(JSON.parse(savedBookingData));
    } else {
      router.push('/my-booking');
    }
  }, [router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const confirmationData = {
        ...bookingData,
        customer: formData,
        bookingId: `BK${Date.now()}`,
        bookingDate: new Date().toISOString()
      };
      
      localStorage.setItem('bookingConfirmation', JSON.stringify(confirmationData));
      localStorage.removeItem('bookingCart');
      localStorage.removeItem('bookingData');
      
      router.push('/booking/confirmation');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // ==================== STEP COMPONENTS ====================
  const Step1PersonalInfo = () => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-full flex items-center justify-center text-white font-bold">
          1
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#05073C]">Personal Information</h2>
          <p className="text-gray-600">Tell us about yourself</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            First Name *
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter your first name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter your last name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
              placeholder="your@email.com"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Phone Number *
          </label>
          <div className="relative">
            <Phone size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button
          type="button"
          onClick={nextStep}
          disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
          className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-8 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-[#EB662B] transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <span>Continue to Billing</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const Step2BillingAddress = () => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-full flex items-center justify-center text-white font-bold">
          2
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#05073C]">Billing Address</h2>
          <p className="text-gray-600">Where should we send your documents?</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Street Address *
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter your street address"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter your city"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Country *
          </label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter your country"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ZIP/Postal Code *
          </label>
          <input
            type="text"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter ZIP code"
          />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300 flex items-center space-x-2"
        >
          <ChevronRight size={20} className="rotate-180" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={!formData.address || !formData.city || !formData.country || !formData.zipCode}
          className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-8 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-[#EB662B] transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <span>Continue to Payment</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const Step3Payment = () => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-full flex items-center justify-center text-white font-bold">
          3
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#05073C]">Payment Information</h2>
          <p className="text-gray-600">Secure payment with SSL encryption</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Card Number *
          </label>
          <div className="relative">
            <CreditCard size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleInputChange}
              required
              maxLength={19}
              placeholder="1234 5678 9012 3456"
              className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Name on Card *
          </label>
          <input
            type="text"
            name="cardName"
            value={formData.cardName}
            onChange={handleInputChange}
            required
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Enter name as shown on card"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Expiry Date *
          </label>
          <input
            type="text"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleInputChange}
            required
            placeholder="MM/YY"
            maxLength={5}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            CVV *
          </label>
          <div className="relative">
            <Lock size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="cvv"
              value={formData.cvv}
              onChange={handleInputChange}
              required
              maxLength={4}
              placeholder="123"
              className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300 flex items-center space-x-2"
        >
          <ChevronRight size={20} className="rotate-180" />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={!formData.cardNumber || !formData.cardName || !formData.expiryDate || !formData.cvv}
          className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-8 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-[#EB662B] transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <span>Continue to Review</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const Step4Review = () => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-full flex items-center justify-center text-white font-bold">
          4
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#05073C]">Review & Confirm</h2>
          <p className="text-gray-600">Final check before booking</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Personal Info Review */}
        <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50">
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={20} />
            <span>Personal Information</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold text-gray-600">Name:</span>
              <p className="text-gray-800">{formData.firstName} {formData.lastName}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Email:</span>
              <p className="text-gray-800">{formData.email}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Phone:</span>
              <p className="text-gray-800">{formData.phone}</p>
            </div>
          </div>
        </div>

        {/* Billing Address Review */}
        <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50">
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={20} />
            <span>Billing Address</span>
          </h3>
          <div className="text-sm">
            <p className="text-gray-800">{formData.address}</p>
            <p className="text-gray-800">{formData.city}, {formData.country} {formData.zipCode}</p>
          </div>
        </div>

        {/* Payment Review */}
        <div className="border-2 border-green-200 rounded-xl p-6 bg-green-50">
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={20} />
            <span>Payment Method</span>
          </h3>
          <div className="text-sm">
            <p className="text-gray-800">Card ending in {formData.cardNumber.slice(-4)}</p>
            <p className="text-gray-800">Expires: {formData.expiryDate}</p>
          </div>
        </div>

        {/* Special Requests */}
        <div className="border-2 border-gray-200 rounded-xl p-6">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Special Requests</h3>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleInputChange}
            rows={4}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EB662B] focus:border-[#EB662B] transition-all duration-300"
            placeholder="Any special requests or notes for your booking..."
          />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300 flex items-center space-x-2"
        >
          <ChevronRight size={20} className="rotate-180" />
          <span>Back</span>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-8 py-3 rounded-xl font-bold hover:from-orange-600 hover:to-[#EB662B] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Confirm Booking - ${bookingData?.summary.grandTotal.toFixed(2)}</span>
              <CheckCircle size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  );

  // ==================== PROGRESS BAR ====================
  const ProgressBar = () => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
      <div className="flex items-center justify-between">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step 
                ? 'bg-gradient-to-r from-[#EB662B] to-[#e94e1b] border-[#EB662B] text-white' 
                : 'border-gray-300 text-gray-500'
            } font-bold`}>
              {currentStep > step ? <CheckCircle size={20} /> : step}
            </div>
            <div className={`font-semibold ${currentStep >= step ? 'text-[#05073C]' : 'text-gray-500'}`}>
              {step === 1 && 'Personal Info'}
              {step === 2 && 'Billing Address'}
              {step === 3 && 'Payment'}
              {step === 4 && 'Review'}
            </div>
            {step < 4 && (
              <div className={`w-16 h-1 ${currentStep > step ? 'bg-gradient-to-r from-[#EB662B] to-[#e94e1b]' : 'bg-gray-300'}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // ==================== LOADING & ERROR STATES ====================
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#05073C] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Hotel size={32} className="text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Booking Data Found</h2>
          <p className="text-gray-600 mb-6">Please add items to your cart first.</p>
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 bg-[#05073C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#05073C]/90 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  // ==================== MAIN RENDER ====================
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <Link href="/my-booking" className="inline-flex items-center space-x-3 text-[#05073C] group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold">Back to Cart</span>
          </Link>
          <div className="text-center lg:text-right">
            <h1 className="text-4xl font-bold text-[#05073C] mb-2">Complete Your Booking</h1>
            <p className="text-gray-600">Step {currentStep} of 4 - Follow the steps to confirm your booking</p>
          </div>
        </div>

        {/* Progress Bar */}
        <ProgressBar />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && <Step1PersonalInfo />}
              {currentStep === 2 && <Step2BillingAddress />}
              {currentStep === 3 && <Step3Payment />}
              {currentStep === 4 && <Step4Review />}
            </form>
          </div>

          {/* Booking Summary - Always Visible */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-[#05073C] mb-6">Booking Summary</h2>
              
              {/* Selected Items */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-800 mb-4">Selected Items ({bookingData.cart.length})</h3>
                <div className="space-y-4">
                  {bookingData.cart.map(item => (
                    <div key={item.id} className="flex gap-3 p-3 border border-gray-200 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.type === 'flight' ? (item as Flight).airline : item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = '/placeholder-image.jpg';
                        }}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 text-sm">{item.name}</h4>
                        <p className="text-[#05073C] font-bold text-sm mt-1">
                          ${item.price} 
                          <span className="text-gray-600 text-xs font-normal ml-1">
                            {item.type === 'hotel' ? '/night' : '/person'}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${bookingData.summary.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxes & Fees</span>
                  <span className="font-semibold">${bookingData.summary.taxes.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Charge</span>
                  <span className="font-semibold">${bookingData.summary.serviceCharge.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold text-[#05073C]">
                    <span>Total Amount</span>
                    <span>${bookingData.summary.grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;