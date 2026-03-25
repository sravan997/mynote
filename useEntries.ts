import { useState, useEffect } from 'react';
import { Entry } from '../types';

export function useEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);

  // Load entries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('executive-log-entries');
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load entries', e);
      }
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem('executive-log-entries', JSON.stringify(entries));
    }
  }, [entries]);

  const addEntry = (content: string, type: 'Task' | 'Strategy Idea' | 'Important Note', image?: string) => {
    const newEntry: Entry = {
      id: crypto.randomUUID(),
      type,
      content,
      priority: 'Medium',
      timestamp: new Date().toISOString(),
      status: 'Pending',
      starred: false,
      image,
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  const toggleStatus = (id: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, status: entry.status === 'Pending' ? 'Done' : 'Pending' } : entry
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const updateEntry = (id: string, content: string) => {
    setEntries((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, content } : entry))
    );
  };

  // NEW: Function to toggle starred status
  const toggleStar = (id: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, starred: !entry.starred } : entry
      )
    );
  };

  return {
    entries,
    addEntry,
    toggleStatus,
    deleteEntry,
    updateEntry,
    toggleStar,
  };
}