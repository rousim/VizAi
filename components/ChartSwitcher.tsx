import React from 'react';
import { ChartType } from '../types';
import { BarChart, LineChart, AreaChart, PieChart, Dot, Target, Network, Pyramid, Layers, CircleDot } from 'lucide-react';

interface ChartSwitcherProps {
  currentType: ChartType;
  suggestedTypes: ChartType[];
  onTypeChange: (newType: ChartType) => void;
}

const chartIcons: Record<ChartType, React.ElementType> = {
  [ChartType.BAR]: BarChart,
  [ChartType.LINE]: LineChart,
  [ChartType.AREA]: AreaChart,
  [ChartType.PIE]: PieChart,
  [ChartType.SCATTER]: Dot,
  [ChartType.RADAR]: Target,
  [ChartType.TREEMAP]: Network,
  [ChartType.FUNNEL]: Pyramid,
  [ChartType.COMPOSED]: Layers,
  [ChartType.RADIAL_BAR]: CircleDot,
};

export const ChartSwitcher: React.FC<ChartSwitcherProps> = ({ currentType, suggestedTypes, onTypeChange }) => {
  if (suggestedTypes.length <= 1) {
    return null;
  }

  return (
    <div className="flex items-center gap-1 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-1">
      {suggestedTypes.map((type) => {
        const Icon = chartIcons[type];
        const isActive = type === currentType;
        return (
          <button
            key={type}
            onClick={() => onTypeChange(type)}
            title={`Switch to ${type.charAt(0).toUpperCase() + type.slice(1)} Chart`}
            className={`p-2 rounded-md transition-colors text-slate-400 hover:text-white ${
              isActive ? 'bg-primary-600 !text-white' : 'hover:bg-slate-700'
            }`}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
};