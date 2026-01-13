'use client';

import React, { useState } from 'react';
import {
  Database,
  ChevronDown,
  Rows3,
  Columns3,
  ArrowUpDown,
  Filter,
  Sparkles,
  Settings2,
  MoreHorizontal,
} from 'lucide-react';

interface ToolbarProps {
  rowCount: number;
  columnCount: { current: number; total: number };
}

export default function Toolbar({ rowCount, columnCount }: ToolbarProps) {
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-2 sm:px-4 py-2 sm:py-3 bg-white border-b border-gray-200 gap-2 sm:gap-0">
      {/* Left side - Data controls */}
      <div className="flex items-center gap-1 sm:gap-2 flex-wrap w-full sm:w-auto">
        {/* Load Data button */}
        <button className="relative flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors group">
          <Database className="w-4 h-4" />
          <span className="text-xs sm:text-sm font-medium">Load Data</span>
          <ChevronDown className="w-3 sm:w-4 h-3 sm:h-4" />
          {/* Notification badge */}
          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
            1
          </span>
        </button>

        <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block" />

        {/* Row count */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Rows3 className="w-4 h-4" />
          <span className="text-xs sm:text-sm">{rowCount} Rows</span>
        </button>

        {/* Column count */}
        <button className="relative flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Columns3 className="w-4 h-4" />
          <span className="text-xs sm:text-sm">{columnCount.current}/{columnCount.total} Columns</span>
          {/* Green dot indicator */}
          <span className="absolute -top-0.5 right-0 w-2 h-2 bg-green-500 rounded-full" />
        </button>

        {/* Sort - hidden on mobile */}
        <button className="hidden md:flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <ArrowUpDown className="w-4 h-4" />
          <span className="text-sm">Sort by</span>
        </button>

        {/* Filter - hidden on mobile */}
        <button className="hidden md:flex relative items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filter</span>
          {/* Blue dot indicator */}
          <span className="absolute -top-0.5 right-1 w-2 h-2 bg-blue-500 rounded-full" />
        </button>

        {/* More options button for mobile */}
        <button
          className="md:hidden flex items-center gap-1 px-2 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
          onClick={() => setShowMoreOptions(!showMoreOptions)}
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-1 sm:gap-2 w-full sm:w-auto justify-end">
        <button className="hidden sm:flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="text-xs sm:text-sm font-medium">Action</span>
          <ChevronDown className="w-3 sm:w-4 h-3 sm:h-4" />
        </button>

        {/* Enrichment button group */}
        <div className="flex items-center">
          <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-purple-600 text-white rounded-l-lg hover:bg-purple-700 transition-colors">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-medium">Enrichment</span>
          </button>
          <button className="px-1.5 sm:px-2 py-1.5 sm:py-2 bg-purple-600 text-white border-l border-purple-500 rounded-r-lg hover:bg-purple-700 transition-colors">
            <ChevronDown className="w-3 sm:w-4 h-3 sm:h-4" />
          </button>
        </div>

        {/* Settings */}
        <button className="p-1.5 sm:p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
          <Settings2 className="w-4 sm:w-5 h-4 sm:h-5" />
        </button>
      </div>

      {/* Mobile more options dropdown */}
      {showMoreOptions && (
        <div className="md:hidden w-full flex items-center gap-2 pt-2 border-t border-gray-100 mt-2">
          <button className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-sm">Sort</span>
          </button>
          <button className="relative flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Filter</span>
            <span className="absolute -top-0.5 right-1 w-2 h-2 bg-blue-500 rounded-full" />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <span className="text-sm">Action</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
