
import React, { useState, useEffect } from 'react';
import { Contact } from '../types';

interface ActiveCallProps {
  contact: Contact;
  startTime?: number;
  isEnding: boolean;
  onEndCall: () => void;
}

const ActiveCall: React.FC<ActiveCallProps> = ({ contact, startTime, isEnding, onEndCall }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!startTime || isEnding) return;

    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, isEnding]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`absolute inset-0 z-40 flex flex-col items-center justify-between py-24 px-8 transition-colors duration-1000 ${
      isEnding ? 'bg-zinc-900' : 'bg-black'
    }`}>
      <div className="flex flex-col items-center text-center">
        <h2 className="text-4xl font-light mb-2">{contact.name}</h2>
        <p className={`text-sm tracking-widest uppercase ${isEnding ? 'text-red-500' : 'text-zinc-500'}`}>
          {isEnding ? 'Call Ended' : formatTime(elapsed)}
        </p>
      </div>

      <div className="w-full grid grid-cols-3 gap-y-12 gap-x-4 max-w-xs">
        {[
          { icon: 'mute', label: 'mute' },
          { icon: 'keypad', label: 'keypad' },
          { icon: 'speaker', label: 'speaker' },
          { icon: 'add', label: 'add call' },
          { icon: 'facetime', label: 'FaceTime' },
          { icon: 'contacts', label: 'contacts' },
        ].map((btn, i) => (
          <div key={i} className="flex flex-col items-center gap-2 opacity-60">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
              {/* Simplified icons */}
              <div className="w-6 h-6 border-2 border-white/50 rounded-md"></div>
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">{btn.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center">
        <button 
          onClick={onEndCall}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all ${
            isEnding ? 'scale-0 opacity-0' : 'bg-red-500 hover:bg-red-600 active:scale-90'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-[135deg]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </button>
      </div>
    </div>
  );
};

export default ActiveCall;
