import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { ChartRenderer } from './ChartRenderer';
import { ChartConfig, DataPoint } from '../types';
import { Button } from './Button';
import { X } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: DataPoint[];
  config: ChartConfig;
}

const ColorPicker: React.FC<{ label: string; value: string; onChange: (value: string) => void }> = ({ label, value, onChange }) => (
    <div>
        <label className="block text-xs font-medium text-slate-400 mb-1">{label}</label>
        <div className="relative flex items-center h-10 w-full px-3 rounded-md border border-slate-700 bg-slate-900">
            <span className="text-sm text-slate-300 mr-2">{value}</span>
            <input
                type="color"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div
                className="w-6 h-6 rounded-md border border-slate-600 ml-auto"
                style={{ backgroundColor: value }}
            />
        </div>
    </div>
);

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, data, config }) => {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#1e293b');
  const [scale, setScale] = useState(2);
  const [isRendering, setIsRendering] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!previewRef.current || isRendering) return;
    setIsRendering(true);
    
    try {
        const canvas = await html2canvas(previewRef.current, {
            backgroundColor: null, // Use the element's background
            logging: false,
            useCORS: true,
            scale: scale,
        });
        const image = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.href = image;
        const filename = (config.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'chart');
        link.download = `${filename}_${scale}x.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Failed to export chart:", error);
    } finally {
        setIsRendering(false);
        onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-50 p-0 md:p-4">
      <div className="bg-slate-900 border-slate-800 md:border rounded-none md:rounded-2xl w-full h-full md:max-w-5xl md:h-auto md:max-h-[80vh] flex flex-col shadow-2xl">
        <header className="flex items-center justify-between p-4 border-b border-slate-800 shrink-0">
          <h2 className="text-lg font-semibold text-white">Customize Chart Export</h2>
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </header>
        
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Controls */}
          <div className="w-full md:w-1/3 p-6 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto space-y-6">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Export Settings</h3>
            <ColorPicker label="Background Color" value={backgroundColor} onChange={setBackgroundColor} />
            <ColorPicker label="Text & Axis Color" value={textColor} onChange={setTextColor} />

            <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Export Scale</label>
                <select 
                    value={scale}
                    onChange={(e) => setScale(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-md border border-slate-700 bg-slate-900 text-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                    <option value={1}>1x (Standard)</option>
                    <option value={2}>2x (High Resolution)</option>
                    <option value={3}>3x (Ultra High Resolution)</option>
                </select>
            </div>
          </div>
          
          {/* Preview */}
          <div className="flex-1 md:w-2/3 p-6 flex items-center justify-center bg-slate-800/20">
            <div ref={previewRef} className="w-full h-full p-6" style={{ backgroundColor }}>
              <ChartRenderer data={data} config={config} textColor={textColor} />
            </div>
          </div>
        </main>

        <footer className="p-4 flex justify-end gap-3 border-t border-slate-800 shrink-0">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button variant="primary" onClick={handleExport} isLoading={isRendering}>
                {isRendering ? 'Rendering...' : 'Export as PNG'}
            </Button>
        </footer>
      </div>
    </div>
  );
};