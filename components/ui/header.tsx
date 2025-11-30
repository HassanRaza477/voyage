"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  id: string;
  fullName: string;
  email: string;
  role?: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // User data ko sync karne ke liye function
  const syncUserData = () => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error parsing user data:', error);
          localStorage.removeItem('user');
          setUser(null);
        }
      } else {
        setUser(null);
      }
    }
  };

  useEffect(() => {
    setMounted(true);
    syncUserData(); // Initial user data load

    // Storage event listen karo taaki multiple tabs me bhi sync rahe
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user') {
        syncUserData();
      }
    };

    // Custom event listen karo for login/logout
    const handleAuthChange = () => {
      syncUserData();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('authChange', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = async () => {
    try {
      // Local storage se user data remove karo
      localStorage.removeItem('user');
      localStorage.removeItem('token'); // Agar token bhi use kar rahe hain to
      
      // State update karo
      setUser(null);
      
      // Server-side logout API call
      await fetch('/api/auth/logout', { method: 'POST' });
      
      // Auth change event trigger karo
      window.dispatchEvent(new Event('authChange'));
      
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      router.push('/');
      router.refresh();
    }
  };

  // Login successful hone par call karne ke liye function
  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    // Auth change event trigger karo taaki sab navbar update ho jaye
    window.dispatchEvent(new Event('authChange'));
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/hotels" },
    { name: "Flights", path: "/flights" },
    { name: "Packages", path: "/packages" },
    { name: "Destinations", path: "/destinations" },
    { name: "Contact", path: "/contact" }
  ];

  const isActive = (path: string) => {
    if (!pathname) return false;
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  if (!mounted) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-100 h-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="w-20 h-6 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "mx-4 mt-4 rounded-2xl backdrop-blur-md bg-white/90 shadow-lg border border-[#EB662B]/10"
            : "bg-white shadow-md border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Section */}
            <div className="flex items-center space-x-8">
              {/* Logo */}
              <Link 
                href="/" 
                className="flex items-center space-x-2 group transition-transform duration-200 hover:scale-105"
              >
                <div className="w-9 h-9 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">✈️</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#EB662B] to-[#e94e1b] bg-clip-text text-transparent">
                  Voyage
                </span>
              </Link>

              {/* Navigation Links (Desktop) */}
              <div className="hidden lg:flex items-center space-x-6">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`font-medium transition-all duration-200 relative group px-3 py-2 rounded-lg ${
                      isActive(item.path)
                        ? "text-[#EB662B] bg-[#EB662B]/5"
                        : "text-gray-700 hover:text-[#EB662B] hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                    <span 
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#EB662B] transition-all duration-200 ${
                        isActive(item.path) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 text-gray-500 hover:text-[#EB662B] hover:bg-[#EB662B]/10 rounded-xl transition-all duration-200 hover:scale-105"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Desktop Auth Links */}
              <div className="hidden md:flex items-center space-x-3">
                {user ? (
                  <div className="flex items-center space-x-3">
                    {/* Dashboard Link */}
                    <Link 
                      href="/dashboard" 
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        pathname?.startsWith('/dashboard') 
                          ? "text-[#EB662B] bg-[#EB662B]/10" 
                          : "text-gray-600 hover:text-[#EB662B] hover:bg-[#EB662B]/10"
                      }`}
                    >
                      Dashboard
                    </Link>
                    
                    {/* My Bookings Link */}
                    <Link 
                      href="/my-bookings" 
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        pathname?.startsWith('/my-bookings') 
                          ? "text-[#EB662B] bg-[#EB662B]/10" 
                          : "text-gray-600 hover:text-[#EB662B] hover:bg-[#EB662B]/10"
                      }`}
                    >
                      My Bookings
                    </Link>

                    {/* User Profile Dropdown */}
                    <div className="relative group">
                      <button className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                        <div className="w-8 h-8 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {user?.fullName?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className="text-sm font-medium text-gray-700 max-w-24 truncate">
                          {user?.fullName?.split(' ')[0] || 'User'}
                        </span>
                        <svg className="w-4 h-4 text-gray-500 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {/* Dropdown Menu */}
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900 truncate">{user?.fullName || 'User'}</p>
                          <p className="text-xs text-gray-500 truncate">{user?.email || ''}</p>
                        </div>
                        <Link 
                          href="/profile" 
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#EB662B] transition-colors duration-200"
                        >
                          <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          My Profile
                        </Link>
                        <button 
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 transition-colors duration-200"
                        >
                          <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <Link 
                      href="/login" 
                      className="px-6 py-2.5 rounded-lg font-medium text-[#EB662B] hover:bg-[#EB662B]/10 transition-all duration-200 hover:scale-105"
                    >
                      Sign In
                    </Link>
                    <Link 
                      href="/register" 
                      className="bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-6 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="md:hidden p-2.5 rounded-lg text-gray-500 hover:text-[#EB662B] hover:bg-[#EB662B]/10 transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden border-t border-gray-200 py-4 bg-white/95 backdrop-blur-sm rounded-b-2xl">
              <div className="flex flex-col space-y-1">
                {navLinks.map((item) => (
                  <Link 
                    key={item.name}
                    href={item.path} 
                    className={`px-4 py-3 font-medium rounded-lg transition-colors duration-200 ${
                      isActive(item.path)
                        ? "text-[#EB662B] bg-[#EB662B]/10"
                        : "text-gray-700 hover:text-[#EB662B] hover:bg-gray-50"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Auth Section */}
                <div className="border-t border-gray-200 pt-4 mt-2 space-y-2">
                  {user ? (
                    <>
                      <Link 
                        href="/dashboard" 
                        className="flex items-center px-4 py-3 text-gray-700 hover:text-[#EB662B] font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                        </svg>
                        Dashboard
                      </Link>
                      <Link 
                        href="/my-bookings" 
                        className="flex items-center px-4 py-3 text-gray-700 hover:text-[#EB662B] font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        My Bookings
                      </Link>
                      <Link 
                        href="/profile" 
                        className="flex items-center px-4 py-3 text-gray-700 hover:text-[#EB662B] font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        My Profile
                      </Link>
                      <button 
                        onClick={() => { handleLogout(); setIsOpen(false); }} 
                        className="flex items-center w-full px-4 py-3 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors duration-200 text-left"
                      >
                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col space-y-2 px-2">
                      <Link 
                        href="/login" 
                        className="px-4 py-3 text-center font-medium text-[#EB662B] hover:bg-[#EB662B]/10 rounded-lg transition-colors duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        Sign In
                      </Link>
                      <Link 
                        href="/register" 
                        className="px-4 py-3 text-center font-medium text-white bg-gradient-to-r from-[#EB662B] to-[#e94e1b] rounded-lg shadow-md transition-all duration-200 hover:scale-105"
                        onClick={() => setIsOpen(false)}
                      >
                        Get Started
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      
      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20">
          <div ref={searchRef} className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Search Travel</h3>
              <button 
                onClick={() => setIsSearchOpen(false)} 
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                aria-label="Close search"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSearch} className="relative p-6">
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  placeholder="Search for destinations, hotels, flights..." 
                  className="w-full pl-12 pr-32 py-4 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-[#EB662B]/20 focus:border-[#EB662B] transition-all duration-200"
                  autoFocus 
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-[#EB662B] to-[#e94e1b] text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}