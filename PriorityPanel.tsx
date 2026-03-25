import { Entry } from '../types';
import { EntryCard } from './EntryCard';

interface PriorityPanelProps {
  entries: Entry[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  onToggleStar: (id: string) => void;
}

export function PriorityPanel({ entries, onToggleStatus, onDelete, onUpdate, onToggleStar }: PriorityPanelProps) {
  const highPriorityEntries = entries.filter(
    (e) => e.priority === 'High' && e.status === 'Pending'
  );

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 hidden lg:block">
      <h2 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-red-500 rounded-full" />
        High Priority
      </h2>
      {highPriorityEntries.length === 0 ? (
        <p className="text-slate-500 text-sm text-center py-8">
          No high priority items
        </p>
      ) : (
        <div className="space-y-2">
          {highPriorityEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
              onUpdate={onUpdate}
              onToggleStar={onToggleStar}
            />
          ))}
        </div>
      )}
    </div>
  );
}