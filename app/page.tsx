'use client';

import Header from '@/components/Header';
import ControlBar from '@/components/ControlBar';
import Worksheet from '@/components/Worksheet';
import Footer from '@/components/Footer';
import { useState, useMemo } from 'react';
import { DUMMY_DATA } from './data';

export default function Home() {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'missing' | 'complete'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSave = () => {
    alert('Changes saved successfully!');
    setHasUnsavedChanges(false);
  };

  const handleDiscard = () => {
    if (confirm('Discard all unsaved changes?')) {
      alert('Changes discarded!');
      setHasUnsavedChanges(false);
    }
  };

  const filteredData = useMemo(() => {
    let data = DUMMY_DATA;

    if (activeFilter !== 'all') {
      data = data.filter(row => row.status === activeFilter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      data = data.filter(row =>
        row.lan.toLowerCase().includes(query) ||
        row.applicationNumber.toLowerCase().includes(query) ||
        row.customerName.toLowerCase().includes(query)
      );
    }

    return data;
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-bgMain text-primary font-sans antialiased overflow-x-hidden">
      <Header />
      <ControlBar
        hasUnsavedChanges={hasUnsavedChanges}
        onSave={handleSave}
        onDiscard={handleDiscard}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <Worksheet data={filteredData} />
      <Footer />
    </div>
  );
}
