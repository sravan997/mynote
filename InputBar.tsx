import { useState, useRef, useEffect } from 'react';
import { CheckSquare, Lightbulb, Star, Image as ImageIcon, X, Mic, ScanLine, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';

interface InputBarProps {
  onAddEntry: (content: string, type: 'Task' | 'Strategy Idea' | 'Important Note', image?: string) => void;
  viewMode: 'date' | 'starred';
  onToggleView: () => void;
}

export function InputBar({ onAddEntry, viewMode, onToggleView }: InputBarProps) {
  const [content, setContent] = useState('');
  const [type, setType] = useState<'Task' | 'Strategy Idea' | 'Important Note'>('Task');
  const [savedTime, setSavedTime] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scanInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setContent(prev => prev + (prev ? ' ' : '') + transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = () => {
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  const handleSubmit = () => {
    if (content.trim() || imagePreview) {
      onAddEntry(content.trim() || 'Image attachment', type, imagePreview || undefined);
      setContent('');
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (scanInputRef.current) scanInputRef.current.value = '';
      
      const now = new Date();
      setSavedTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setTimeout(() => setSavedTime(null), 2000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Enter now creates a new line.
    // Use Ctrl+Enter or Cmd+Enter to submit.
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAIScan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsScanning(true);
      
      // Simulate AI Processing Delay
      setTimeout(() => {
        // Simulated AI Extraction Result
        const simulatedExtraction = "\n\n[AI Extracted]: Quarterly review notes attached. Focus on Q3 growth metrics and team expansion strategy.";
        setContent(prev => prev + simulatedExtraction);
        
        // Auto-switch to Idea mode if it looks like a strategy note
        if (simulatedExtraction.toLowerCase().includes('strategy')) {
          setType('Strategy Idea');
        }
        
        setIsScanning(false);
      }, 2500);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-lg">
      {/* Mode Toggles */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setType('Task')}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
            ${type === 'Task' 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }
          `}
        >
          <CheckSquare className="w-4 h-4" />
          Task
        </button>
        <button
          onClick={() => setType('Strategy Idea')}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
            ${type === 'Strategy Idea' 
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }
          `}
        >
          <Lightbulb className="w-4 h-4" />
          Idea
        </button>
        
        {/* Important Note Mode */}
        <button
          onClick={() => setType('Important Note')}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
            ${type === 'Important Note' 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }
          `}
        >
          <Star className="w-4 h-4" />
          Note
        </button>

        {/* Star Filter Button */}
        <button
          onClick={onToggleView}
          className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ml-auto
            ${viewMode === 'starred' 
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-700/50'
            }
          `}
          title="Show Starred Only"
        >
          <Star className={`w-4 h-4 ${viewMode === 'starred' ? 'fill-current' : ''}`} />
          Starred
        </button>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <div className="mb-3 relative inline-block">
          <img src={imagePreview} alt="Preview" className="h-24 rounded-lg border border-slate-600 object-cover" />
          <button
            onClick={removeImage}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Scanning Indicator */}
      {isScanning && (
        <div className="mb-3 flex items-center gap-2 text-sm text-blue-400 bg-blue-500/10 px-3 py-2 rounded-lg border border-blue-500/20">
          <Loader2 className="w-4 h-4 animate-spin" />
          AI Scanning image and extracting data...
        </div>
      )}

      {/* Input Area */}
      <div className="relative">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            type === 'Task' 
              ? "What needs to be done?" 
              : type === 'Strategy Idea' 
              ? "Capture your strategic thought..." 
              : "Log an important note..."
          }
          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent resize-none min-h-[80px]"
          rows={3}
        />

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            {/* Standard Image Upload */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                type="button"
                asChild
              >
                <span className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Image
                </span>
              </Button>
            </label>

            {/* AI Scanner */}
            <input
              type="file"
              ref={scanInputRef}
              onChange={handleAIScan}
              accept="image/*"
              className="hidden"
              id="ai-scan"
              disabled={isScanning}
            />
            <label htmlFor="ai-scan" className={`cursor-pointer ${isScanning ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                type="button"
                asChild
                disabled={isScanning}
              >
                <span className="flex items-center gap-2">
                  {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <ScanLine className="w-4 h-4" />}
                  AI Scan
                </span>
              </Button>
            </label>

            {/* Voice Recording */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleListening}
              className={`
                transition-all duration-200
                ${isListening 
                  ? 'text-red-400 bg-red-500/10 hover:bg-red-500/20 animate-pulse' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
                }
              `}
              type="button"
            >
              <Mic className={`w-4 h-4 ${isListening ? 'fill-current' : ''}`} />
              {isListening ? 'Listening...' : 'Voice'}
            </Button>
          </div>

          {savedTime && (
            <span className="text-xs text-slate-500 animate-in fade-in slide-in-from-bottom-2">
              Saved at {savedTime}
            </span>
          )}

          <Button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            size="sm"
          >
            Save Entry
          </Button>
        </div>
        
        {/* Helper Text */}
        <div className="text-right mt-1">
            <span className="text-[10px] text-slate-600">Press Ctrl + Enter to save</span>
        </div>
      </div>
    </div>
  );
}