import { format, isSameDay, eachDayOfInterval, startOfMonth, endOfMonth, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Entry } from '../types';

interface CalendarProps {
  activeDate: Date;
  onDateSelect: (date: Date) => void;
  entries: Entry[];
  onDateJump: (dateStr: string) => void;
}

export function Calendar({ activeDate, onDateSelect, entries, onDateJump }: CalendarProps) {
  const monthStart = startOfMonth(activeDate);
  const monthEnd = endOfMonth(activeDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const hasEntryOnDay = (day: Date) => {
    return entries.some(entry => isSameDay(new Date(entry.timestamp), day));
  };

  const handleDateJumpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('dateJump') as HTMLInputElement;
    if (input.value) {
      onDateJump(input.value);
      input.value = '';
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-4">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300">
          {format(activeDate, 'MMMM yyyy')}
        </h3>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-slate-400 hover:text-slate-200"
            onClick={() => onDateSelect(subMonths(activeDate, 1))}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-slate-400 hover:text-slate-200"
            onClick={() => onDateSelect(addMonths(activeDate, 1))}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Day Headers */}
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
          <div key={day} className="text-xs text-slate-600 font-medium py-1">
            {day}
          </div>
        ))}

        {/* Days */}
        {days.map(day => {
          const isActive = isSameDay(day, activeDate);
          const hasEntry = hasEntryOnDay(day);
          const isToday = isSameDay(day, new Date());

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDateSelect(day)}
              className={`
                relative h-8 w-8 rounded-lg text-sm font-medium transition-all
                flex flex-col items-center justify-center
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                  : 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }
                ${isToday && !isActive ? 'border border-blue-500/50' : ''}
              `}
            >
              {format(day, 'd')}
              {hasEntry && (
                <span className={`
                  absolute bottom-1 w-1 h-1 rounded-full
                  ${isActive ? 'bg-white' : 'bg-blue-400'}
                `} />
              )}
            </button>
          );
        })}
      </div>

      {/* Date Jump Input */}
      <form onSubmit={handleDateJumpSubmit} className="pt-2 border-t border-slate-700">
        <input
          name="dateJump"
          type="text"
          placeholder="Go to date (YYYY-MM-DD)"
          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
        />
      </form>
    </div>
  );
}