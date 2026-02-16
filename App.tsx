
import React, { useState, useEffect, useCallback } from 'react';
import PhoneApp from './components/PhoneApp';
import IncomingCall from './components/IncomingCall';
import BiometricPrompt from './components/BiometricPrompt';
import ActiveCall from './components/ActiveCall';
import { Contact, CallState, CallInfo } from './types';

const INITIAL_CONTACTS: Contact[] = [
  { id: '1', name: 'Mom', number: '+1 (555) 010-2233', isPersonal: true, avatar: 'https://picsum.photos/seed/mom/200' },
  { id: '2', name: 'James Smith', number: '+1 (555) 012-3456', isPersonal: false, avatar: 'https://picsum.photos/seed/james/200' },
  { id: '3', name: 'Emily Davis', number: '+1 (555) 014-7890', isPersonal: true, avatar: 'https://picsum.photos/seed/emily/200' },
  { id: '4', name: 'Work - Office', number: '+1 (555) 999-0000', isPersonal: false, avatar: 'https://picsum.photos/seed/office/200' },
  { id: '5', name: 'Alex (Private)', number: '+1 (555) 777-8888', isPersonal: true, avatar: 'https://picsum.photos/seed/alex/200' },
];

const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [callState, setCallState] = useState<CallState>(CallState.IDLE);
  const [currentCall, setCurrentCall] = useState<CallInfo | null>(null);

  const triggerCall = (contact: Contact) => {
    setCurrentCall({ contact });
    setCallState(CallState.INCOMING);
  };

  const handleTogglePersonal = (id: string) => {
    setContacts(prev => prev.map(c => 
      c.id === id ? { ...c, isPersonal: !c.isPersonal } : c
    ));
  };

  const handleAnswerAttempt = () => {
    if (currentCall?.contact.isPersonal) {
      setCallState(CallState.AUTHENTICATING);
    } else {
      startCall();
    }
  };

  const startCall = () => {
    setCurrentCall(prev => prev ? { ...prev, startTime: Date.now() } : null);
    setCallState(CallState.ACTIVE);
  };

  const handleAuthSuccess = () => {
    startCall();
  };

  const handleDecline = () => {
    setCallState(CallState.IDLE);
    setCurrentCall(null);
  };

  const handleEndCall = () => {
    setCallState(CallState.ENDED);
    setTimeout(() => {
      setCallState(CallState.IDLE);
      setCurrentCall(null);
    }, 1500);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Mobile Frame Simulation */}
      <div className="w-full max-w-[430px] h-full max-h-[932px] bg-zinc-950 shadow-2xl relative flex flex-col overflow-hidden md:rounded-[55px] md:border-[8px] md:border-zinc-800">
        
        {/* Notch / Dynamic Island area */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-b-2xl z-50 flex items-center justify-center">
           <div className="w-12 h-1 bg-zinc-800 rounded-full"></div>
        </div>

        {/* Dynamic Screens */}
        {callState === CallState.IDLE && (
          <PhoneApp 
            contacts={contacts} 
            onTogglePersonal={handleTogglePersonal} 
            onTriggerCall={triggerCall}
          />
        )}

        {callState === CallState.INCOMING && currentCall && (
          <IncomingCall 
            contact={currentCall.contact} 
            onAnswer={handleAnswerAttempt} 
            onDecline={handleDecline} 
          />
        )}

        {callState === CallState.AUTHENTICATING && currentCall && (
          <BiometricPrompt 
            onSuccess={handleAuthSuccess} 
            onCancel={handleDecline}
          />
        )}

        {(callState === CallState.ACTIVE || callState === CallState.ENDED) && currentCall && (
          <ActiveCall 
            contact={currentCall.contact} 
            startTime={currentCall.startTime} 
            isEnding={callState === CallState.ENDED}
            onEndCall={handleEndCall}
          />
        )}
      </div>
    </div>
  );
};

export default App;
