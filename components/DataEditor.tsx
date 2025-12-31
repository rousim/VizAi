import React from 'react';

interface DataEditorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
}

export const DataEditor: React.FC<DataEditorProps> = ({ value, onChange, error }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-semibold text-slate-300">Data Input (JSON or CSV)</label>
        {error && <span className="text-xs text-red-400">{error}</span>}
      </div>
      <textarea
        className={`w-full flex-1 bg-slate-950 text-slate-300 font-mono text-xs p-4 rounded-xl border ${error ? 'border-red-500' : 'border-slate-800'} focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none resize-none`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder='[{"category": "A", "value": 10}, ...]'
        spellCheck={false}
      />
    </div>
  );
};