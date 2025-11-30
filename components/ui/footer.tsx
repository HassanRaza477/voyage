"use client";
import React from 'react';
import Link from 'next/link';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Send,
  Globe,
  Shield,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-[#EB662B] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">V</span>
              </div>
              <span className="text-2xl font-bold text-white">  voyage</span>
            </Link>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Discover the world with Tourz - your trusted travel companion for unforgettable adventures, 
              curated experiences, and lifelong memories.
            </p>
            
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#EB662B] transition-all duration-300 transform hover:-translate-y-1"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#EB662B] transition-all duration-300 transform hover:-translate-y-1"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#EB662B] transition-all duration-300 transform hover:-translate-y-1"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#EB662B] transition-all duration-300 transform hover:-translate-y-1"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'Home',
                'About Us',
                'Destinations',
                'Tours',
                'Activities',
                'Blog',
                'Contact'
              ].map((item) => (
                <li key={item}>
                  <Link 
                    href="#" 
                    className="text-gray-300 hover:text-[#EB662B] transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#EB662B] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span>{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Popular Destinations</h3>
            <ul className="space-y-3">
              {[
                'Paris, France',
                'Bali, Indonesia',
                'Tokyo, Japan',
                'Rome, Italy',
                'New York, USA',
                'Dubai, UAE',
                'Bangkok, Thailand'
              ].map((destination) => (
                <li key={destination}>
                  <Link 
                    href="#" 
                    className="text-gray-300 hover:text-[#EB662B] transition-colors duration-300 flex items-center space-x-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#EB662B] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span>{destination}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Info</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#EB662B] mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  123 Travel Street, Adventure City<br />
                  TC 12345, Tourland
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#EB662B] flex-shrink-0" />
                <a href="tel:+11234567890" className="text-gray-300 hover:text-[#EB662B] transition-colors">
                  +1 (123) 456-7890
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#EB662B] flex-shrink-0" />
                <a href="mailto:hello@tourz.com" className="text-gray-300 hover:text-[#EB662B] transition-colors">
                  hello@tourz.com
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gray-800 rounded-xl p-4">
              <h4 className="font-semibold mb-3 text-white">Newsletter</h4>
              <p className="text-gray-300 text-sm mb-3">
                Subscribe for travel tips and exclusive deals
              </p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#EB662B] focus:border-transparent"
                />
                <button className="bg-[#EB662B] text-white p-2 rounded-lg hover:bg-[#d3551e] transition-colors duration-300">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            
            {/* Copyright */}
            <div className="flex items-center space-x-4 text-gray-300 text-sm">
              <p>&copy; {currentYear} Tourz. All rights reserved.</p>
              <div className="flex items-center space-x-4">
                <Link href="#" className="hover:text-[#EB662B] transition-colors duration-300 flex items-center space-x-1">
                  <Shield className="w-4 h-4" />
                  <span>Privacy</span>
                </Link>
                <Link href="#" className="hover:text-[#EB662B] transition-colors duration-300 flex items-center space-x-1">
                  <Globe className="w-4 h-4" />
                  <span>Terms</span>
                </Link>
              </div>
            </div>

            {/* Payment Methods & Made with love */}
            <div className="flex items-center space-x-6 text-gray-300 text-sm">
              <div className="flex items-center space-x-2">
                <span>Accepted Payments:</span>
                <div className="flex space-x-2">
                  {/* Payment Icons - You can replace with actual payment logos */}
                  <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs">VISA</div>
                  <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs">MC</div>
                  <div className="w-8 h-5 bg-gray-700 rounded flex items-center justify-center text-xs">PP</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-[#EB662B] fill-[#EB662B]" />
                <span>for travelers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-[#EB662B] text-white p-4 rounded-full shadow-2xl hover:bg-[#d3551e] transition-all duration-300 transform hover:scale-110 group">
          <div className="relative">
            <Phone className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          <div className="absolute -top-12 right-0 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
            Need Help? Call Us!
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;