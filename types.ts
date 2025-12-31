export interface DataPoint {
  [key: string]: string | number;
}

export enum ChartType {
  BAR = 'bar',
  LINE = 'line',
  AREA = 'area',
  SCATTER = 'scatter',
  PIE = 'pie',
  RADAR = 'radar',
  TREEMAP = 'treemap',
  FUNNEL = 'funnel',
  COMPOSED = 'composed',
  RADIAL_BAR = 'radial_bar',
}

export interface ChartConfig {
  type: ChartType;
  xAxisKey: string;
  yAxisKeysLeft: string[];
  yAxisKeysRight?: string[];
  title: string;
  description?: string;
  colors: string[];
  suggestedChartTypes?: ChartType[];
  xAxisLabel?: string;
  yAxisLabelLeft?: string;
  yAxisLabelRight?: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
  isThinking?: boolean;
  groundingMetadata?: any;
}

export interface ToolCallResponse {
    functionCalls: {
        id: string;
        name: string;
        args: Record<string, any>;
    }[];
}