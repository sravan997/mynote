import { Entry } from '../types';
import { EntryCard } from './EntryCard';

interface EntryListProps {
  entries: Entry[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  onToggleStar: (id: string) => void;
}

export function EntryList({ entries, onToggleStatus, onDelete, onUpdate, onToggleStar }: EntryListProps) {
  const pendingEntries = entries.filter((e) => e.status === 'Pending');
  const completedEntries = entries.filter((e) => e.status === 'Done');

  return (
    <div className="space-y-6">
      {/* Pending Section */}
      {pendingEntries.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Pending ({pendingEntries.length})
          </h2>
          {pendingEntries.map((entry) => (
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

      {/* Completed Section */}
      {completedEntries.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Completed ({completedEntries.length})
          </h2>
          {completedEntries.map((entry) => (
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

      {/* Empty State */}
      {entries.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No entries for this period.</p>
        </div>
      )}
    </div>
  );
}