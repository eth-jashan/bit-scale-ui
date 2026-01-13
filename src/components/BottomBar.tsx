'use client';

import React, { useState } from 'react';
import {
  Plus,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  XCircle,
  Play,
  Copy,
  Headphones,
} from 'lucide-react';

interface Tab {
  id: string;
  label: string;
  active: boolean;
}

interface BottomBarProps {
  tabs: Tab[];
  onTabChange?: (tabId: string) => void;
}

export default function BottomBar({ tabs: initialTabs, onTabChange }: BottomBarProps) {
  const [tabs, setTabs] = useState(initialTabs);

  const handleTabClick = (tabId: string) => {
    setTabs(tabs.map(tab => ({ ...tab, active: tab.id === tabId })));
    onTabChange?.(tabId);
  };

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-2 py-2 bg-white border-t border-gray-200 gap-2 sm:gap-0">
      {/* Left side - Tabs (scrollable on mobile) */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 sm:pb-0 -mx-2 px-2 sm:mx-0 sm:px-0 scrollbar-hide">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`relative flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-md whitespace-nowrap transition-all ${
              tab.active
                ? 'text-purple-700 bg-purple-50 font-medium'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            {index === 0 && <Plus className="w-3 sm:w-4 h-3 sm:h-4" />}
            <span className="truncate max-w-[100px] sm:max-w-none">{tab.label}</span>
            {index === 1 && (
              <button className="ml-1 p-0.5 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-3 h-3 text-gray-400" />
              </button>
            )}
            {/* Active indicator */}
            {tab.active && (
              <div className="absolute bottom-0 left-1 right-1 h-0.5 bg-purple-600 rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-1 sm:gap-2 justify-between sm:justify-end border-t sm:border-t-0 border-gray-100 pt-2 sm:pt-0">
        {/* Navigation (hidden on small mobile) */}
        <div className="hidden sm:flex items-center gap-1">
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="hidden sm:block w-px h-6 bg-gray-200" />

        {/* Kill Run */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors">
          <XCircle className="w-4 h-4" />
          <span className="text-xs sm:text-sm font-medium">Kill Run</span>
        </button>

        {/* Auto Run (icon only on mobile) */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
          <Play className="w-4 h-4" />
          <span className="hidden sm:inline text-xs sm:text-sm">Auto Run</span>
        </button>

        {/* Auto Dedupe (icon only on mobile) */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
          <Copy className="w-4 h-4" />
          <span className="hidden sm:inline text-xs sm:text-sm">Auto Dedupe</span>
        </button>

        {/* Play button (hidden on mobile) */}
        <button className="hidden md:block p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Support */}
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-sm">
          <Headphones className="w-4 h-4" />
          <span className="hidden xs:inline text-xs sm:text-sm font-medium">Support</span>
        </button>
      </div>
    </div>
  );
}
