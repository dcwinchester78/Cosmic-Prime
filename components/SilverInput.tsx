import React from 'react';

interface SilverInputProps {
  value: string;
  onChange: (val: string) => void;
  disabled?: boolean;
}

const SilverInput: React.FC<SilverInputProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="relative group w-full max-w-2xl mx-auto">
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            // Only allow digits
            const val = e.target.value;
            if (/^\d*$/.test(val)) onChange(val);
          }}
          disabled={disabled}
          placeholder="ENTER A NUMBER TO JUDGE..."
          className="block w-full p-4 text-center text-xl md:text-3xl font-mono text-slate-900 bg-gradient-to-b from-gray-100 to-gray-300 rounded-lg border-2 border-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300 outline-none shadow-inner placeholder-gray-500 transition-all"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gray-400/20 to-transparent pointer-events-none rounded-b-lg"></div>
      </div>
    </div>
  );
};

export default SilverInput;