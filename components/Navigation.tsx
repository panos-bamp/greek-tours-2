"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, User } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl md:text-3xl font-bold">
              <span className="text-primary">Greek</span>
              <span className="text-secondary"> Airport Transfers</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Airport Transfers
            </Link>
            <Link 
              href="/car-rentals" 
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Car Rentals
            </Link>
            <Link 
              href="/destinations" 
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Destinations
            </Link>
            <Link 
              href="/help" 
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Help
            </Link>
            <Link 
              href="/my-booking" 
              className="flex items-center space-x-2 text-gray-700 hover:text-primary font-medium transition-colors"
            >
              <User className="h-5 w-5" />
              <span>My Booking</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Airport Transfers
              </Link>
              <Link 
                href="/car-rentals" 
                className="text-gray-700 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Car Rentals
              </Link>
              <Link 
                href="/destinations" 
                className="text-gray-700 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Destinations
              </Link>
              <Link 
                href="/help" 
                className="text-gray-700 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Help
              </Link>
              <Link 
                href="/my-booking" 
                className="text-gray-700 hover:text-primary font-medium transition-colors py-2 flex items-center space-x-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="h-5 w-5" />
                <span>My Booking</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
