
import React, { useState, useRef, useEffect } from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const StatusDropdown: React.FC<Props> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options = ['托管状态', '已开启', '已关闭', '未开启'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        className={`flex items-center justify-between w-full h-[40px] px-3 border rounded bg-white cursor-pointer transition-all ${
          isOpen ? 'border-blue-500 ring-1 ring-blue-500/20' : 'border-gray-200 hover:border-blue-400'
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm text-gray-500">{value}</span>
        <svg 
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-[70] top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-1">
          <div className="py-1">
            {options.map((opt) => (
              <div
                key={opt}
                className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                  value === opt 
                    ? 'bg-blue-600 text-white font-medium' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
              >
                {opt}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
