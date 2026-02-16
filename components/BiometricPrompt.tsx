
import React, { useState, useEffect } from 'react';

interface BiometricPromptProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const BiometricPrompt: React.FC<BiometricPromptProps> = ({ onSuccess, onCancel }) => {
  const [stage, setStage] = useState<'IDLE' | 'SCANNING' | 'SUCCESS'>('IDLE');

  useEffect(() => {
    // Automatically trigger scan simulation
    const scanTimer = setTimeout(() => {
      setStage('SCANNING');
    }, 500);

    const successTimer = setTimeout(() => {
      setStage('SUCCESS');
    }, 2000);

    const finalTimer = setTimeout(() => {
      onSuccess();
    }, 2800);

    return () => {
      clearTimeout(scanTimer);
      clearTimeout(successTimer);
      clearTimeout(finalTimer);
    };
  }, [onSuccess]);

  return (
    <div className="absolute inset-0 z-50 bg-black/60 ios-blur flex items-center justify-center p-8 transition-all">
      <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] w-full max-w-xs aspect-square flex flex-col items-center justify-center p-8 text-center animate-pop-in">
        
        {/* FaceID / Biometric Icon Animation */}
        <div className="relative mb-8">
          {stage === 'SCANNING' && (
            <div className="absolute -inset-4 border-2 border-blue-500 rounded-full animate-pulse"></div>
          )}
          
          <svg 
            viewBox="0 0 24 24" 
            className={`w-24 h-24 transition-all duration-500 ${
              stage === 'SUCCESS' ? 'text-green-500 scale-110' : 'text-zinc-400'
            }`}
          >
            {stage === 'SUCCESS' ? (
                <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            ) : (
                <path fill="currentColor" d="M12 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 2c0-2.66-5.33-4-8-4s-8 1.34-8 4v2h16v-2zm-2.12-6.12c-.14-.14-.33-.22-.53-.22-.2 0-.39.08-.53.22-.29.29-.29.77 0 1.06l1.06 1.06c.29.29.77.29 1.06 0s.29-.77 0-1.06l-1.06-1.06zM7.06 8.94c.29-.29.29-.77 0-1.06L6 6.82c-.14-.14-.33-.22-.53-.22s-.39.08-.53.22c-.29.29-.29.77 0 1.06l1.06 1.06c.29.29.77.29 1.06 0zM12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            )}
          </svg>
        </div>

        <h3 className="text-xl font-semibold mb-2">
          {stage === 'SUCCESS' ? 'Authenticated' : 'Biometric Guard'}
        </h3>
        <p className="text-zinc-500 text-sm">
          {stage === 'SUCCESS' 
            ? 'Access granted, connecting...' 
            : 'Personal calls require biometric verification to answer.'}
        </p>

        <button 
          onClick={onCancel}
          className="mt-8 text-blue-500 font-medium hover:text-blue-400"
        >
          Cancel
        </button>
      </div>

      <style>{`
        @keyframes pop-in {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in {
          animation: pop-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default BiometricPrompt;
