import React from 'react';

interface SurferButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
}

const SurferButton: React.FC<SurferButtonProps> = ({ onClick, loading, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        relative px-8 py-4 mt-6 
        font-bold text-lg md:text-xl uppercase tracking-widest cosmic-font
        text-slate-900
        bg-gradient-to-r from-gray-300 via-white to-gray-300 
        rounded-full 
        border-2 border-gray-400
        shadow-[0_0_20px_rgba(255,255,255,0.3)]
        hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] 
        hover:scale-105 active:scale-95
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        overflow-hidden
      `}
    >
      {/* Shine effect */}
      <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 animate-[shimmer_2s_infinite]"></div>
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Communing...
          </>
        ) : (
          "Summon the Power Cosmic"
        )}
      </span>
    </button>
  );
};

export default SurferButton;