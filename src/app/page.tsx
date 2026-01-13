'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Toolbar from '@/components/Toolbar';
import DataTable from '@/components/DataTable';
import BottomBar from '@/components/BottomBar';
import { mockData, tabs } from '@/data/mockData';

export default function Home() {
  const [progress, setProgress] = useState(10);

  // Simulate grid progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 2;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header with navigation and payment banner */}
      <Header progress={Math.round(progress)} />

      {/* Toolbar with actions */}
      <Toolbar
        rowCount={2000}
        columnCount={{ current: 16, total: 20 }}
      />

      {/* Data Table */}
      <DataTable data={mockData} />

      {/* Bottom Bar with tabs */}
      <BottomBar tabs={tabs} />
    </div>
  );
}
