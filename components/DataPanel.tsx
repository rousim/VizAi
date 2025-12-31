import React from 'react';
import { DataEditor } from './DataEditor';
import { Database, Globe, X } from 'lucide-react';

interface DataPanelProps {
    value: string;
    onChange: (value: string) => void;
    error: string | null;
    dataSource: any;
    onClose: () => void;
}

export const DataPanel: React.FC<DataPanelProps> = ({ value, onChange, error, dataSource, onClose }) => {
    const hasSources = dataSource && dataSource.groundingChunks && dataSource.groundingChunks.length > 0;

    return (
        <div className="h-full flex flex-col p-4 md:p-6">
            <div className="flex items-center justify-between mb-2 text-slate-400 shrink-0">
                <div className="flex items-center gap-2">
                    <Database size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Source Data</span>
                </div>
                <button onClick={onClose} className="p-1 rounded-md hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
                    <X size={18} />
                </button>
            </div>
            <div className={`flex-1 grid grid-cols-1 ${hasSources ? 'md:grid-cols-3' : ''} gap-6 min-h-0`}>
                <div className={`min-h-0 h-full ${hasSources ? 'md:col-span-2' : ''}`}>
                    <DataEditor value={value} onChange={onChange} error={error} />
                </div>
                {hasSources && (
                    <div className="w-full h-full flex flex-col min-h-0">
                        <div className="flex items-center gap-2 mb-2 text-slate-400 shrink-0">
                            <Globe size={14} />
                            <h3 className="text-xs font-semibold uppercase tracking-wider">Data Sources</h3>
                        </div>
                        <div className="flex-1 overflow-y-auto bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                            {dataSource.groundingChunks.map((chunk: any, i: number) => {
                                if (chunk.web) {
                                    return (
                                        <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="block text-sm p-2 rounded-md bg-slate-800/50 hover:bg-slate-800 transition-colors">
                                            <span className="font-medium text-primary-400 hover:text-primary-300">{chunk.web.title}</span>
                                            <span className="text-xs text-slate-500 block truncate">{chunk.web.uri}</span>
                                        </a>
                                    );
                                }
                                return null;
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
