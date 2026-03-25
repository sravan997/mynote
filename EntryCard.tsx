import { useState, useEffect } from 'react';
import { CheckSquare, Lightbulb, Star, Trash2, Edit3, Check, X, Volume2, VolumeX } from 'lucide-react';
import { Entry } from '../types';

interface EntryCardProps {
  entry: Entry;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  onToggleStar: (id: string) => void; // New prop for starring
}

export function EntryCard({ entry, onToggleStatus, onDelete, onUpdate, onToggleStar }: EntryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(entry.content);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleEditSave = () => {
    onUpdate(entry.id, editContent);
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditContent(entry.content);
    setIsEditing(false);
  };

  const handleDeleteClick = () => {
    if (showDeleteConfirm) {
      onDelete(entry.id);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const handleSpeak = () => {
    if (!window.speechSynthesis) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(entry.content);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      // Optional: Select a voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => voice.lang.includes('en'));
      if (preferredVoice) utterance.voice = preferredVoice;

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const getIcon = () => {
    if (entry.type === 'Task') return <CheckSquare className="w-5 h-5" />;
    if (entry.type === 'Strategy Idea') return <Lightbulb className="w-5 h-5" />;
    if (entry.type === 'Important Note') return <Star className="w-5 h-5 text-purple-400" />;
    return null;
  };

  const getTypeColor = () => {
    if (entry.type === 'Task') return 'text-blue-400';
    if (entry.type === 'Strategy Idea') return 'text-amber-400';
    if (entry.type === 'Important Note') return 'text-purple-400';
    return 'text-slate-400';
  };

  return (
    <div className={`
      bg-slate-800 border border-slate-700 rounded-xl p-4 transition-all duration-200
      ${entry.status === 'Done' ? 'opacity-70' : 'hover:border-slate-600'}
    `}>
      <div className="flex items-start gap-3">
        {/* Left Icon / Checkbox */}
        <div className="flex-shrink-0 mt-0.5">
          {entry.type === 'Task' ? (
            <button
              onClick={() => onToggleStatus(entry.id)}
              className={`
                rounded-md p-1 transition-colors
                ${entry.status === 'Done' ? 'text-green-400' : 'text-slate-500 hover:text-slate-300'}
              `}
            >
              <CheckSquare className={`w-5 h-5 ${entry.status === 'Done' ? 'fill-current' : ''}`} />
            </button>
          ) : (
            <div className={getTypeColor()}>
              {getIcon()}
            </div>
          )}
        </div>

        {/* Center Content */}
        <div className="flex-grow min-w-0">
          {isEditing ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleEditSave();
                  if (e.key === 'Escape') handleEditCancel();
                }}
                className="flex-grow bg-slate-900 border border-slate-600 rounded px-2 py-1 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <button
                onClick={handleEditSave}
                className="text-green-400 hover:text-green-300 p-1"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleEditCancel}
                className="text-red-400 hover:text-red-300 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <p className={`
                text-sm leading-relaxed break-words
                ${entry.status === 'Done' ? 'line-through text-slate-500' : 'text-slate-100'}
              `}>
                {entry.content}
              </p>
              {entry.image && (
                <img src={entry.image} alt="Attachment" className="mt-2 rounded-lg max-h-40 border border-slate-700" />
              )}
            </>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {!isEditing && (
            <>
              {/* Star Button (Important) */}
              <button
                onClick={() => onToggleStar(entry.id)}
                className={`
                  p-1.5 rounded-md transition-colors
                  ${entry.starred 
                    ? 'text-amber-400 bg-amber-500/10 hover:bg-amber-500/20' 
                    : 'text-slate-500 hover:text-amber-400 hover:bg-amber-500/10'
                  }
                `}
                title={entry.starred ? "Unmark as Important" : "Mark as Important"}
              >
                <Star className={`w-4 h-4 ${entry.starred ? 'fill-current' : ''}`} />
              </button>

              {/* Audio Button (Read Aloud) */}
              <button
                onClick={handleSpeak}
                className={`
                  p-1.5 rounded-md transition-colors
                  ${isSpeaking 
                    ? 'text-blue-400 bg-blue-500/10 animate-pulse' 
                    : 'text-slate-500 hover:text-blue-400 hover:bg-blue-500/10'
                  }
                `}
                title={isSpeaking ? "Stop Reading" : "Read Aloud"}
              >
                {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Edit Button */}
              <button
                onClick={() => setIsEditing(true)}
                className="text-slate-500 hover:text-slate-300 p-1.5 rounded-md hover:bg-slate-700 transition-colors"
                title="Edit"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Delete Button */}
          <button
            onClick={handleDeleteClick}
            className={`
              p-1.5 rounded-md transition-colors relative
              ${showDeleteConfirm 
                ? 'text-red-500 bg-red-500/10 animate-pulse' 
                : 'text-slate-500 hover:text-red-400 hover:bg-red-500/10'
              }
            `}
            title={showDeleteConfirm ? "Click again to delete" : "Delete"}
          >
            <Trash2 className="w-4 h-4" />
            {showDeleteConfirm && (
              <span className="absolute -top-8 right-0 bg-slate-900 text-xs text-white px-2 py-1 rounded whitespace-nowrap border border-slate-700">
                Confirm delete?
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}