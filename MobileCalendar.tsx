import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getMonthDays, isSameDayAs, formatDisplayDate } from '../utils/dateUtils';

interface MobileCalendarProps {
  currentDate: Date;
  onDateSelect: (date: Date) => void;
  daysWithEntries: Set<string>;
}

export function MobileCalendar({ currentDate, onDateSelect, daysWithEntries }: MobileCalendarProps) {
  const [viewDate, setViewDate] = useState(currentDate);
  const today = new Date();

  const days = getMonthDays(viewDate);

  const goToToday = () => {
    const now = new Date();
    setViewDate(now);
    onDateSelect(now);
  };

  const prevMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setViewDate(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setViewDate(newDate);
  };

  const getDayClassName = (date: Date) => {
    const isSelected = isSameDayAs(date, currentDate);
    const isToday = isSameDayAs(date, today);
    const hasEntry = daysWithEntries.has(date.getDate().toString());

    let classes = 'relative flex-shrink-0 w-12 h-12 flex flex-col items-center justify-center rounded-lg cursor-pointer transition-colors ';
    
    if (isSelected) {
      classes += 'bg-blue-500 text-white ';
    } else if (isToday) {
      classes += 'bg-slate-700 text-blue-400 ';
    } else {
      classes += 'text-slate-400 hover:bg-slate-700 ';
    }

    return classes;
  };

  return (
    <div className="lg:hidden bg-slate-800 border-b border-slate-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="p-1 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h2 className="text-sm font-medium text-slate-100">
            {formatDisplayDate(viewDate.toISOString())}
          </h2>
          <button
            onClick={nextMonth}
            className="p-1 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={goToToday}
          className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          Today
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
        {Array.from({ length: days[0].getDay() }).map((_, i) => (
          <div key={`empty-${i}`} className="w-12 flex-shrink-0" />
        ))}
        {days.map((date) => (
          <div
            key={date.toISOString()}
            onClick={() => onDateSelect(date)}
            className={getDayClassName(date)}
          >
            <span className="text-xs">{date.getDate()}</span>
            {daysWithEntries.has(date.getDate().toString()) && (
              <div className="w-1 h-1 bg-blue-400 rounded-full mt-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}