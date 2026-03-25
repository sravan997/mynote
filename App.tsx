import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Menu, Search } from 'lucide-react';
import { useEntries } from './hooks/useEntries';
import { InputBar } from './components/InputBar';
import { Calendar } from './components/Calendar';
import { EntryList } from './components/EntryList';
import { getDateString } from './utils/dateUtils';

function App() {
  const { entries, addEntry, toggleStatus, deleteEntry, updateEntry, toggleStar } = useEntries();
  const [activeDate, setActiveDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'date' | 'starred'>('date');

  const filteredEntries = entries.filter((entry) => {
    const entryDate = getDateString(entry.timestamp);
    const activeDateStr = getDateString(activeDate.toISOString());
    
    if (viewMode === 'starred') {
      return entry.starred;
    }
    return entryDate === activeDateStr;
  });

  const handleDateJump = (dateStr: string) => {
    const parsed = parseISO(dateStr);
    if (!isNaN(parsed.getTime())) {
      setActiveDate(parsed);
      setViewMode('date');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Menu className="w-6 h-6 text-slate-400" />
            <h1 className="text-xl font-semibold tracking-tight">Executive Log</h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Search className="w-4 h-4" />
            <span>{format(activeDate, 'MMMM d, yyyy')}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Left Sidebar - Calendar */}
          <aside className="lg:col-span-1">
            <Calendar 
              activeDate={activeDate} 
              onDateSelect={setActiveDate} 
              entries={entries}
              onDateJump={handleDateJump}
            />
          </aside>

          {/* Center - Feed */}
          <section className="lg:col-span-3 space-y-4">
            <InputBar 
              onAddEntry={addEntry} 
              viewMode={viewMode}
              onToggleView={() => setViewMode(viewMode === 'date' ? 'starred' : 'date')}
            />
            <EntryList 
              entries={filteredEntries}
              onToggleStatus={toggleStatus}
              onDelete={deleteEntry}
              onUpdate={updateEntry}
              onToggleStar={toggleStar}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;