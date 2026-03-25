import { format, isSameDay, parseISO, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns';

// Convert ISO string or Date object to local YYYY-MM-DD string
export const getDateString = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  // Using en-CA locale gives us YYYY-MM-DD format based on local timezone
  return d.toLocaleDateString('en-CA');
};

export const formatDisplayDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'MMMM yyyy');
};

export const isSameDayAs = (date1: Date | string, date2: Date | string): boolean => {
  return isSameDay(new Date(date1), new Date(date2));
};

export const isValidDate = (dateString: string): boolean => {
  const date = parseISO(dateString);
  return !isNaN(date.getTime());
};

export const getMonthDays = (date: Date): Date[] => {
  return eachDayOfInterval({
    start: startOfMonth(date),
    end: endOfMonth(date),
  });
};