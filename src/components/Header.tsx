'use client';

import React, { useState } from 'react';
import {
  Home,
  Star,
  ChevronRight,
  Maximize2,
  Minus,
  RefreshCw,
  Info,
  Menu,
  X,
} from 'lucide-react';

interface HeaderProps {
  progress: number;
}

export default function Header({ progress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col w-full">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-2 sm:px-4 py-2 bg-white border-b border-gray-200">
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          {/* Mobile menu button */}
          <button
            className="p-2 hover:bg-gray-100 rounded-md transition-colors lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-600" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {/* Home and Star icons */}
          <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-md transition-colors">
            <Home className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 ml-1 sm:ml-2 text-xs sm:text-sm truncate">
            <span className="text-gray-700 hidden md:inline truncate">Workbook - Bitscale UX /UI testing flow</span>
            <span className="text-gray-700 md:hidden truncate">Bitscale UX</span>
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-gray-900 font-medium truncate">Bitscale grid only</span>
          </nav>
        </div>

        {/* Center - Progress Indicator */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 bg-gray-50 px-2 sm:px-3 py-1.5 rounded-lg">
            <span className="text-xs sm:text-sm text-gray-600 hidden md:inline">Grid running</span>
            <div className="w-16 sm:w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs sm:text-sm font-medium text-gray-700">{progress}%</span>
          </div>
          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors hidden lg:block">
            <Maximize2 className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-1.5 hover:bg-gray-100 rounded transition-colors hidden lg:block">
            <Minus className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-1 sm:gap-3">
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors hidden sm:block">
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
          <div className="hidden sm:flex items-center gap-1 px-2 sm:px-3 py-1.5 bg-gray-50 rounded-lg">
            <span className="text-xs sm:text-sm font-medium text-gray-700">500/500</span>
          </div>
          <span className="px-2 sm:px-3 py-1 bg-green-100 text-green-700 text-xs sm:text-sm font-medium rounded-full">
            Free
          </span>
        </div>
      </div>

      {/* Mobile Progress (shown on small screens) */}
      <div className="sm:hidden flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
        <span className="text-xs text-gray-600">Grid running</span>
        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs font-medium text-gray-700">{progress}%</span>
      </div>

      {/* Payment Warning Banner */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-2 sm:px-4 py-2 sm:py-2.5 bg-red-500 text-white">
        <span className="text-xs sm:text-sm font-medium text-center">
          Payment failed. 450,000 credits will permanently expire in 30 days
        </span>
        <button className="p-1 hover:bg-red-400 rounded-full transition-colors">
          <Info className="w-4 h-4" />
        </button>
        <button className="px-3 sm:px-4 py-1 sm:py-1.5 bg-white text-gray-900 text-xs sm:text-sm font-medium rounded-md hover:bg-gray-100 transition-colors">
          Pay Now
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-24 left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-50 p-4">
          <div className="flex flex-col gap-3">
            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md">
              <Home className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Home</span>
            </button>
            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md">
              <RefreshCw className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-700">Refresh</span>
            </button>
            <div className="flex items-center gap-2 p-2">
              <span className="text-sm text-gray-700">Credits: 500/500</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
