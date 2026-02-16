
import React, { useState } from 'react';
import { Contact } from '../types';
import { Shield, ShieldOff, Phone, Settings, User, Clock } from 'lucide-react';

// Using standard Lucide-style SVG icons manually to ensure compatibility without external dependency issues
const ShieldIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);

const ShieldOffIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m2 2 20 20M5 5a10 10 0 0 0-1 5v7c0 6 8 10 8 10a10 10 0 0 0 5-1.7M12 2 8 3.5M20 11V5l-3.2-1.2"/></svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

interface PhoneAppProps {
  contacts: Contact[];
  onTogglePersonal: (id: string) => void;
  onTriggerCall: (contact: Contact) => void;
}

const PhoneApp: React.FC<PhoneAppProps> = ({ contacts, onTogglePersonal, onTriggerCall }) => {
  const [activeTab, setActiveTab] = useState('contacts');

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <div className="pt-16 px-6 pb-4">
        <h1 className="text-3xl font-bold">Contacts</h1>
        <p className="text-zinc-500 text-sm mt-1">Tap the shield to toggle biometric protection</p>
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto px-4">
        {contacts.map((contact) => (
          <div 
            key={contact.id} 
            className="flex items-center justify-between py-4 border-b border-zinc-900 group"
          >
            <div className="flex items-center gap-4 flex-1">
              <img 
                src={contact.avatar} 
                alt={contact.name} 
                className="w-12 h-12 rounded-full object-cover bg-zinc-800" 
              />
              <div className="flex flex-col">
                <span className="font-semibold text-lg flex items-center gap-2">
                  {contact.name}
                  {contact.isPersonal && (
                    <span className="bg-blue-500/10 text-blue-400 p-1 rounded">
                       <ShieldIcon className="w-3 h-3" />
                    </span>
                  )}
                </span>
                <span className="text-zinc-500 text-sm">{contact.number}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => onTogglePersonal(contact.id)}
                className={`p-3 rounded-full transition-all ${
                  contact.isPersonal 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                }`}
                title={contact.isPersonal ? "Protected" : "Public"}
              >
                {contact.isPersonal ? <ShieldIcon /> : <ShieldOffIcon />}
              </button>
              
              <button 
                onClick={() => onTriggerCall(contact)}
                className="p-3 bg-green-600 rounded-full text-white hover:bg-green-500 transition-colors"
              >
                <PhoneIcon />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div className="bg-zinc-900/50 ios-blur py-6 px-8 flex justify-between items-center border-t border-zinc-800">
        <div className="flex flex-col items-center gap-1 text-blue-500">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
           <span className="text-[10px] uppercase font-bold tracking-widest">Contacts</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-zinc-500 opacity-50">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
           <span className="text-[10px] uppercase font-bold tracking-widest">Recents</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-zinc-500 opacity-50">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
           <span className="text-[10px] uppercase font-bold tracking-widest">Keypad</span>
        </div>
      </div>
    </div>
  );
};

export default PhoneApp;
