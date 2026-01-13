'use client';

import React, { useState } from 'react';
import {
  ChevronRight,
  ExternalLink,
  Check,
  Users,
  Calendar,
  Building2,
  Globe,
  Linkedin,
  Mail,
  Loader2,
} from 'lucide-react';
import { TableRow } from '@/data/mockData';

interface DataTableProps {
  data: TableRow[];
}

// Company logos as simple colored icons with hover effects
const CompanyLogo = ({ company }: { company: string }) => {
  const logoStyles: Record<string, { bg: string; text: string; letter: string }> = {
    Google: { bg: 'bg-white', text: 'text-blue-500', letter: 'G' },
    Amazon: { bg: 'bg-gray-900', text: 'text-white', letter: 'a' },
    LinkedIn: { bg: 'bg-blue-600', text: 'text-white', letter: 'in' },
    Microsoft: { bg: 'bg-white', text: 'text-orange-500', letter: 'M' },
    TED: { bg: 'bg-red-600', text: 'text-white', letter: 'TED' },
    Unilever: { bg: 'bg-blue-700', text: 'text-white', letter: 'U' },
    Apple: { bg: 'bg-gray-900', text: 'text-white', letter: '' },
  };

  const style = logoStyles[company] || { bg: 'bg-gray-200', text: 'text-gray-600', letter: company[0] };

  if (company === 'Google') {
    return (
      <div className="w-6 h-6 flex items-center justify-center transform hover:scale-110 transition-transform">
        <span className="text-lg font-bold">
          <span className="text-blue-500">G</span>
        </span>
      </div>
    );
  }

  if (company === 'Apple') {
    return (
      <div className="w-6 h-6 flex items-center justify-center text-gray-900 transform hover:scale-110 transition-transform">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </svg>
      </div>
    );
  }

  if (company === 'TED') {
    return (
      <div className={`w-6 h-6 ${style.bg} ${style.text} rounded flex items-center justify-center transform hover:scale-110 transition-transform`}>
        <span className="text-[8px] font-bold">TED</span>
      </div>
    );
  }

  return (
    <div className={`w-6 h-6 ${style.bg} ${style.text} rounded flex items-center justify-center border border-gray-200 transform hover:scale-110 transition-transform`}>
      <span className="text-xs font-semibold">{style.letter}</span>
    </div>
  );
};

// Avatar component with initials and hover animation
const Avatar = ({ name, initials }: { name: string; initials: string }) => {
  const colors = [
    'bg-blue-100 text-blue-600',
    'bg-green-100 text-green-600',
    'bg-purple-100 text-purple-600',
    'bg-orange-100 text-orange-600',
    'bg-pink-100 text-pink-600',
    'bg-teal-100 text-teal-600',
  ];

  const colorIndex = name.charCodeAt(0) % colors.length;
  const colorClass = colors[colorIndex];

  return (
    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0 transform hover:scale-110 transition-transform cursor-pointer ring-2 ring-transparent hover:ring-purple-200`}>
      <span className="text-[10px] sm:text-xs font-medium">{initials}</span>
    </div>
  );
};

// Email status badge with animation
const EmailStatus = ({ status }: { status: 'found' | 'not_met' | 'pending' }) => {
  if (status === 'found') {
    return (
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-2 py-1 rounded-md group-hover:bg-green-100 transition-colors">
          <Check className="w-4 h-4" />
          <span className="text-xs sm:text-sm">Email Found</span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all" />
      </div>
    );
  }

  if (status === 'not_met') {
    return (
      <div className="flex items-center gap-2 group cursor-pointer">
        <span className="text-xs sm:text-sm text-red-500 bg-red-50 px-2 py-1 rounded-md group-hover:bg-red-100 transition-colors">Run condition not met</span>
        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-0.5 transition-all" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
      <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
    </div>
  );
};

export default function DataTable({ data }: DataTableProps) {
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const toggleRowSelection = (id: number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedRows(newSelection);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === data.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(data.map((row) => row.id)));
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-white">
      <table className="w-full min-w-[900px] lg:min-w-[1200px]">
        <thead className="sticky top-0 z-10">
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="w-10 sm:w-12 px-2 sm:px-4 py-2 sm:py-3">
              <input
                type="checkbox"
                checked={selectedRows.size === data.length}
                onChange={toggleAllRows}
                className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
              />
            </th>
            <th className="w-8 sm:w-10 px-1 sm:px-2 py-2 sm:py-3">
              <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </button>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left min-w-[150px]">
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium">Imported Data</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left hidden md:table-cell min-w-[180px]">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium">Last Updated At</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left min-w-[120px]">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-sm italic font-serif">f</span>
                <span className="text-xs sm:text-sm font-medium">Company Name</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left hidden lg:table-cell min-w-[180px]">
              <div className="flex items-center gap-2 text-gray-600">
                <Globe className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium">Company Website</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left hidden xl:table-cell min-w-[180px]">
              <div className="flex items-center gap-2 text-gray-600">
                <Linkedin className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium">LinkedIn Job URL</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left min-w-[140px]">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-medium">Email Waterfall</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={`border-b border-gray-100 transition-all duration-150 ${
                hoveredRow === row.id ? 'bg-purple-50 shadow-sm' : ''
              } ${selectedRows.has(row.id) ? 'bg-purple-50' : 'hover:bg-gray-50'}`}
              onMouseEnter={() => setHoveredRow(row.id)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <td className="px-2 sm:px-4 py-2 sm:py-3">
                <input
                  type="checkbox"
                  checked={selectedRows.has(row.id)}
                  onChange={() => toggleRowSelection(row.id)}
                  className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
              </td>
              <td className="px-1 sm:px-2 py-2 sm:py-3 text-gray-500 text-xs sm:text-sm">{index + 1}</td>
              <td className="px-2 sm:px-4 py-2 sm:py-3">
                <div className="flex items-center gap-2 sm:gap-3 group cursor-pointer">
                  <Avatar name={row.name} initials={row.avatar} />
                  <span className="text-xs sm:text-sm text-gray-900 group-hover:text-purple-700 transition-colors truncate max-w-[100px] sm:max-w-[150px]">{row.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </div>
              </td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 hidden md:table-cell">
                {row.lastUpdatedAt ? (
                  <span className="text-xs sm:text-sm text-gray-600">{row.lastUpdatedAt}</span>
                ) : (
                  <div className="h-4 w-28 bg-gray-100 rounded animate-pulse" />
                )}
              </td>
              <td className="px-2 sm:px-4 py-2 sm:py-3">
                {row.companyName ? (
                  <div className="flex items-center gap-2 group cursor-pointer">
                    <CompanyLogo company={row.companyName} />
                    <span className="text-xs sm:text-sm text-gray-900 group-hover:text-purple-700 transition-colors">{row.companyName}</span>
                  </div>
                ) : (
                  <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
                )}
              </td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 hidden lg:table-cell">
                {row.companyWebsite ? (
                  <div className="flex items-center gap-2 group">
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" />
                    <a
                      href={row.companyWebsite}
                      className="text-xs sm:text-sm text-gray-600 hover:text-purple-600 hover:underline truncate max-w-[150px]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {row.companyWebsite}
                    </a>
                  </div>
                ) : (
                  <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
                )}
              </td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 hidden xl:table-cell">
                {row.linkedinJobUrl ? (
                  <div className="flex items-center gap-2 group">
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    <a
                      href="#"
                      className="text-xs sm:text-sm text-gray-600 hover:text-blue-600 hover:underline truncate max-w-[150px]"
                    >
                      {row.linkedinJobUrl}
                    </a>
                  </div>
                ) : (
                  <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
                )}
              </td>
              <td className="px-2 sm:px-4 py-2 sm:py-3">
                <EmailStatus status={row.emailStatus} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
