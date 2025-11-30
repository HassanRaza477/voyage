"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  fullName: string;
  email: string;
  role?: string;
}

interface DashboardStats {
  upcomingTrips: number;
  totalBookings: number;
  loyaltyPoints: number;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchDashboardStats(userData.id);
    }
  }, [router]);

  const fetchDashboardStats = async (userId: string) => {
    try {
      // Mock data - aap real API call kar sakte hain
      setStats({
        upcomingTrips: 2,
        totalBookings: 12,
        loyaltyPoints: 1250
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#EB662B] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome back, {user?.fullName}! 👋
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Here's your travel overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">✈️</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Trips</h3>
                <p className="mt-1 text-3xl font-bold text-[#EB662B]">
                  {stats?.upcomingTrips || 0}
                </p>
                <p className="text-sm text-gray-600">Trips in next 30 days</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">📦</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Total Bookings</h3>
                <p className="mt-1 text-3xl font-bold text-[#EB662B]">
                  {stats?.totalBookings || 0}
                </p>
                <p className="text-sm text-gray-600">All time bookings</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <span className="text-2xl">⭐</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Loyalty Points</h3>
                <p className="mt-1 text-3xl font-bold text-[#EB662B]">
                  {stats?.loyaltyPoints || 0}
                </p>
                <p className="text-sm text-gray-600">Available points</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] p-6 rounded-2xl text-white">
            <h3 className="text-xl font-semibold mb-2">Ready for your next adventure?</h3>
            <p className="mb-4 opacity-90">Book your next trip and earn bonus points</p>
            <button 
              onClick={() => router.push('/')}
              className="bg-white text-[#EB662B] px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
            >
              Explore Destinations
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Links</h3>
            <div className="space-y-3">
              <button 
                onClick={() => router.push('/my-bookings')}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-[#EB662B] hover:bg-orange-50 transition-colors duration-200"
              >
                <div className="flex items-center">
                  <span className="text-lg mr-3">📖</span>
                  <span className="font-medium">View My Bookings</span>
                </div>
              </button>
              <button 
                onClick={() => router.push('/profile')}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-[#EB662B] hover:bg-orange-50 transition-colors duration-200"
              >
                <div className="flex items-center">
                  <span className="text-lg mr-3">👤</span>
                  <span className="font-medium">Edit Profile</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#EB662B] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✈️</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Flight to Paris booked</p>
                    <p className="text-sm text-gray-600">March 15, 2024 • 2 days ago</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Confirmed
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#EB662B] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🏨</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Hotel reservation confirmed</p>
                    <p className="text-sm text-gray-600">March 10, 2024 • 1 week ago</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Confirmed
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-[#EB662B] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🚗</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Car rental booked</p>
                    <p className="text-sm text-gray-600">March 5, 2024 • 2 weeks ago</p>
                  </div>
                </div>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                  Pending
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}