"use client";

import { useState } from "react";
import { MapPin, Users, Search } from "lucide-react";

export default function BookingForm() {
  const [hasReturn, setHasReturn] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8">
      {/* Form Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link href="/" className="px-4 py-2 bg-primary text-white rounded font-medium">
          Airport Transfers
        </Link>
        <Link href="/car-rentals" className="px-4 py-2 bg-gray-200 text-gray-700 rounded font-medium hover:bg-gray-300">
          Car Rentals
        </Link>
      </div>

      <form className="space-y-4">
        {/* Pick-up and Drop-off */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Pick-Up
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Airport, hotel, address..."
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Drop-Off
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Airport, hotel, address..."
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        {/* Date, Time, and Passengers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Time
            </label>
            <input
              type="time"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Passengers
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select className="input-field pl-10">
                {[...Array(56)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => setHasReturn(!hasReturn)}
              className={`w-full py-3 px-4 rounded-md font-semibold transition-all ${
                hasReturn 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Add Return
            </button>
          </div>
        </div>

        {/* Return Journey (if selected) */}
        {hasReturn && (
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Return Date
              </label>
              <input
                type="date"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Return Time
              </label>
              <input
                type="time"
                className="input-field"
              />
            </div>
          </div>
        )}

        {/* Search Button */}
        <button
          type="submit"
          className="w-full btn-primary flex items-center justify-center text-lg"
        >
          <Search className="mr-2 h-5 w-5" />
          Search
        </button>
      </form>
    </div>
  );
}

// Helper Link component for tabs
function Link({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
