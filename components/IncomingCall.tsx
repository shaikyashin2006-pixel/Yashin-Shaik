
import React from 'react';
import { Contact } from '../types';

interface IncomingCallProps {
  contact: Contact;
  onAnswer: () => void;
  onDecline: () => void;
}

const IncomingCall: React.FC<IncomingCallProps> = ({ contact, onAnswer, onDecline }) => {
  return (
    <div className="absolute inset-0 z-40 bg-zinc-900 flex flex-col items-center justify-between py-24 px-8 overflow-hidden">
      {/* Background Animated Gradient / Pulse */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-zinc-950 opacity-50 pointer-events-none"></div>
      
      <div className="flex flex-col items-center text-center z-10 animate-fade-in">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping"></div>
          <img 
            src={contact.avatar} 
            alt={contact.name} 
            className="w-32 h-32 rounded-full object-cover border-4 border-zinc-800 shadow-2xl relative" 
          />
        </div>
        <h2 className="text-4xl font-light mb-2">{contact.name}</h2>
        <p className="text-zinc-400 tracking-widest text-sm uppercase">Incoming Call...</p>
      </div>

      <div className="w-full flex justify-between items-center px-6 z-10">
        <div className="flex flex-col items-center gap-3">
          <button 
            onClick={onDecline}
            className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-[135deg]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </button>
          <span className="text-xs text-zinc-400 uppercase tracking-tighter">Decline</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <button 
            onClick={onAnswer}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </button>
          <span className="text-xs text-zinc-400 uppercase tracking-tighter">Accept</span>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default IncomingCall;
