
import React, { useState, useRef, useEffect } from 'react';

interface Props {
  label?: string;
  placeholder: string;
  options: string[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  width?: string;
}

const MultiSelectDropdown: React.FC<Props> = ({ label, placeholder, options, selectedValues, onChange, width = "w-full" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleOption = (val: string) => {
    const newSelected = selectedValues.includes(val)
      ? selectedValues.filter(v => v !== val)
      : [...selectedValues, val];
    onChange(newSelected);
  };

  const toggleAll = () => {
    if (selectedValues.length === filteredOptions.length && filteredOptions.length > 0) {
      onChange([]);
    } else {
      onChange(filteredOptions);
    }
  };

  return (
    <div className={`relative ${width}`} ref={dropdownRef}>
      {label && <label className="block text-[11px] text-gray-400 mb-1">{label}</label>}
      <div 
        className="flex items-center w-full px-3 py-2 border border-gray-200 rounded bg-white cursor-pointer hover:border-blue-400 focus-within:ring-1 focus-within:ring-blue-500 transition-all h-[40px]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1 truncate text-sm">
          {selectedValues.length === 0 ? (
            <span className="text-gray-300">{placeholder}</span>
          ) : (
            <div className="flex flex-wrap gap-1">
              {selectedValues.slice(0, 2).map(v => (
                <span key={v} className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded text-[11px] border border-blue-100 truncate max-w-[100px]">
                  {v}
                </span>
              ))}
              {selectedValues.length > 2 && (
                <span className="text-blue-500 text-[11px] font-medium">+{selectedValues.length - 2}</span>
              )}
            </div>
          )}
        </div>
        <svg className={`w-4 h-4 text-gray-300 ml-2 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-[60] top-full left-0 mt-1 w-full min-w-[260px] bg-white border border-gray-200 rounded shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-1">
          <div className="p-2 border-b border-gray-50">
            <input 
              type="text"
              autoFocus
              className="w-full px-3 py-1.5 border border-gray-100 rounded text-sm focus:outline-none focus:border-blue-400 placeholder:text-gray-300"
              placeholder="搜索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className="max-h-[240px] overflow-y-auto py-1 custom-scrollbar">
            <label className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-50 mb-1">
              <input 
                type="checkbox"
                className="w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                checked={filteredOptions.length > 0 && filteredOptions.every(o => selectedValues.includes(o))}
                onChange={toggleAll}
              />
              <span className="ml-3 text-xs text-gray-500 font-medium">全选当前匹配</span>
            </label>
            
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <label 
                  key={opt} 
                  className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <input 
                    type="checkbox"
                    className="w-3.5 h-3.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    checked={selectedValues.includes(opt)}
                    onChange={() => toggleOption(opt)}
                  />
                  <span className={`ml-3 text-xs truncate ${selectedValues.includes(opt) ? 'text-blue-600' : 'text-gray-600'}`} title={opt}>
                    {opt}
                  </span>
                </label>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-gray-400 text-[11px] italic">无数据</div>
            )}
          </div>
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-[10px] text-gray-400 flex justify-between">
            <span>支持多选过滤</span>
            <button 
              onClick={(e) => { e.stopPropagation(); onChange([]); }}
              className="text-red-400 hover:text-red-500"
            >
              重置
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
