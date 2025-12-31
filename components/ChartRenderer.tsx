import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
  FunnelChart,
  Funnel,
  LabelList,
  ComposedChart,
  RadialBarChart,
  RadialBar,
} from 'recharts';
import { ChartConfig, ChartType, DataPoint } from '../types';

interface ChartRendererProps {
  data: DataPoint[];
  config: ChartConfig;
  textColor?: string;
}

const CustomizedTreemapContent = (props: any) => {
    const { root, depth, x, y, width, height, index, colors, name, textColor } = props;
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={width}
                height={height}
                style={{
                    fill: depth < 2 ? colors[index % colors.length] : 'none',
                    stroke: '#fff',
                    strokeWidth: 2 / (depth + 1e-10),
                    strokeOpacity: 1 / (depth + 1e-10),
                }}
            />
            {depth === 1 ? (
                <text x={x + width / 2} y={y + height / 2 + 7} textAnchor="middle" fill={textColor || "#fff"} fontSize={14}>
                    {name}
                </text>
            ) : null}
        </g>
    );
};

export const ChartRenderer: React.FC<ChartRendererProps> = ({ data, config, textColor }) => {
  const commonProps = {
    data,
    margin: { top: 20, right: 30, left: 20, bottom: 20 },
  };
  
  const axisStroke = textColor || '#94a3b8';
  const tickFill = textColor || '#94a3b8';
  const labelFill = textColor || '#cbd5e1';

  const renderChart = () => {
    switch (config.type) {
      case ChartType.BAR:
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey={config.xAxisKey} 
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.xAxisLabel ? { value: config.xAxisLabel, position: 'insideBottom', dy: 10, fill: labelFill } : undefined}
            />
            <YAxis 
              yAxisId="left"
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.yAxisLabelLeft ? { value: config.yAxisLabelLeft, angle: -90, position: 'insideLeft', fill: labelFill } : undefined}
            />
            {config.yAxisKeysRight && config.yAxisKeysRight.length > 0 && (
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.yAxisLabelRight ? { value: config.yAxisLabelRight, angle: -90, position: 'insideRight', fill: labelFill } : undefined}
              />
            )}
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
              itemStyle={{ color: '#cbd5e1' }}
            />
            <Legend wrapperStyle={{ color: tickFill }} />
            {config.yAxisKeysLeft.map((key, index) => (
              <Bar yAxisId="left" key={key} dataKey={key} fill={config.colors[index % config.colors.length]} />
            ))}
            {config.yAxisKeysRight?.map((key, index) => (
              <Bar yAxisId="right" key={key} dataKey={key} fill={config.colors[(config.yAxisKeysLeft.length + index) % config.colors.length]} />
            ))}
          </BarChart>
        );
      case ChartType.LINE:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey={config.xAxisKey} 
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.xAxisLabel ? { value: config.xAxisLabel, position: 'insideBottom', dy: 10, fill: labelFill } : undefined}
            />
            <YAxis 
              yAxisId="left"
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.yAxisLabelLeft ? { value: config.yAxisLabelLeft, angle: -90, position: 'insideLeft', fill: labelFill } : undefined}
            />
            {config.yAxisKeysRight && config.yAxisKeysRight.length > 0 && (
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.yAxisLabelRight ? { value: config.yAxisLabelRight, angle: -90, position: 'insideRight', fill: labelFill } : undefined}
              />
            )}
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
            />
            <Legend wrapperStyle={{ color: tickFill }} />
            {config.yAxisKeysLeft.map((key, index) => (
              <Line yAxisId="left" key={key} type="monotone" dataKey={key} stroke={config.colors[index % config.colors.length]} strokeWidth={2} dot={{ r: 4, strokeWidth: 0 }} />
            ))}
            {config.yAxisKeysRight?.map((key, index) => (
              <Line yAxisId="right" key={key} type="monotone" dataKey={key} stroke={config.colors[(config.yAxisKeysLeft.length + index) % config.colors.length]} strokeWidth={2} dot={{ r: 4, strokeWidth: 0 }} />
            ))}
          </LineChart>
        );
      case ChartType.AREA:
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey={config.xAxisKey} 
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.xAxisLabel ? { value: config.xAxisLabel, position: 'insideBottom', dy: 10, fill: labelFill } : undefined}
            />
            <YAxis 
              yAxisId="left"
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.yAxisLabelLeft ? { value: config.yAxisLabelLeft, angle: -90, position: 'insideLeft', fill: labelFill } : undefined}
            />
            {config.yAxisKeysRight && config.yAxisKeysRight.length > 0 && (
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.yAxisLabelRight ? { value: config.yAxisLabelRight, angle: -90, position: 'insideRight', fill: labelFill } : undefined}
              />
            )}
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
            />
            <Legend wrapperStyle={{ color: tickFill }} />
            {config.yAxisKeysLeft.map((key, index) => (
              <Area yAxisId="left" key={key} type="monotone" dataKey={key} stroke={config.colors[index % config.colors.length]} fill={config.colors[index % config.colors.length]} fillOpacity={0.6} />
            ))}
            {config.yAxisKeysRight?.map((key, index) => (
              <Area yAxisId="right" key={key} type="monotone" dataKey={key} stroke={config.colors[(config.yAxisKeysLeft.length + index) % config.colors.length]} fill={config.colors[(config.yAxisKeysLeft.length + index) % config.colors.length]} fillOpacity={0.6} />
            ))}
          </AreaChart>
        );
      case ChartType.PIE:
        return (
          <PieChart>
             <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
            />
            <Legend wrapperStyle={{ color: tickFill }} />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey={config.yAxisKeysLeft[0]}
              nameKey={config.xAxisKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={config.colors[index % config.colors.length]} />
              ))}
            </Pie>
          </PieChart>
        );
      case ChartType.SCATTER:
         return (
          <ScatterChart {...commonProps}>
             <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
             <XAxis 
                type="category" 
                dataKey={config.xAxisKey} 
                name={config.xAxisKey} 
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.xAxisLabel ? { value: config.xAxisLabel, position: 'insideBottom', dy: 10, fill: labelFill } : undefined}
             />
             <YAxis 
                type="number" 
                dataKey={config.yAxisKeysLeft[0]} 
                name={config.yAxisKeysLeft[0]} 
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.yAxisLabelLeft ? { value: config.yAxisLabelLeft, angle: -90, position: 'insideLeft', fill: labelFill } : undefined}
             />
             <Tooltip cursor={{ strokeDasharray: '3 3' }} 
                 contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
             />
             <Legend wrapperStyle={{ color: tickFill }} />
             <Scatter name={config.yAxisKeysLeft[0]} data={data} fill={config.colors[0]} />
          </ScatterChart>
         );
      case ChartType.RADAR:
        return (
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#475569" />
                <PolarAngleAxis dataKey={config.xAxisKey} stroke={axisStroke} tick={{ fill: tickFill }}/>
                <PolarRadiusAxis angle={30} domain={[0, 'auto']} stroke={axisStroke} tick={{ fill: tickFill }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Legend wrapperStyle={{ color: tickFill }} />
                {config.yAxisKeysLeft.map((key, index) => (
                    <Radar 
                        key={key} 
                        name={key} 
                        dataKey={key} 
                        stroke={config.colors[index % config.colors.length]} 
                        fill={config.colors[index % config.colors.length]} 
                        fillOpacity={0.6} 
                    />
                ))}
            </RadarChart>
        );
    case ChartType.TREEMAP:
        return (
            <Treemap
                isAnimationActive={false}
                width={730}
                height={250}
                data={data}
                dataKey={config.yAxisKeysLeft[0]}
                nameKey={config.xAxisKey}
                ratio={4 / 3}
                stroke="#fff"
                fill="#8884d8"
                content={<CustomizedTreemapContent colors={config.colors} textColor={textColor} />}
            >
                <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
            </Treemap>
        );
    case ChartType.FUNNEL:
        return (
            <FunnelChart width={730} height={250}>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Funnel
                    dataKey={config.yAxisKeysLeft[0]}
                    data={data}
                    isAnimationActive
                    nameKey={config.xAxisKey}
                >
                    <LabelList position="center" fill="#000" stroke="none" dataKey="name" />
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={config.colors[index % config.colors.length]} />
                    ))}
                </Funnel>
            </FunnelChart>
        );
      case ChartType.COMPOSED:
        return (
          <ComposedChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey={config.xAxisKey} 
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.xAxisLabel ? { value: config.xAxisLabel, position: 'insideBottom', dy: 10, fill: labelFill } : undefined}
            />
            <YAxis 
              yAxisId="left"
              stroke={axisStroke}
              tick={{ fill: tickFill }}
              label={config.yAxisLabelLeft ? { value: config.yAxisLabelLeft, angle: -90, position: 'insideLeft', fill: labelFill } : undefined}
            />
            {config.yAxisKeysRight && config.yAxisKeysRight.length > 0 && (
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke={axisStroke}
                tick={{ fill: tickFill }}
                label={config.yAxisLabelRight ? { value: config.yAxisLabelRight, angle: -90, position: 'insideRight', fill: labelFill } : undefined}
              />
            )}
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
            />
            <Legend wrapperStyle={{ color: tickFill }} />
            {config.yAxisKeysLeft.map((key, index) => {
              const color = config.colors[index % config.colors.length];
              if (index % 3 === 0) return <Bar yAxisId="left" key={key} dataKey={key} fill={color} />;
              if (index % 3 === 1) return <Line yAxisId="left" key={key} type="monotone" dataKey={key} stroke={color} />;
              return <Area yAxisId="left" key={key} type="monotone" dataKey={key} fill={color} stroke={color} fillOpacity={0.6} />;
            })}
             {config.yAxisKeysRight?.map((key, index) => {
              const colorIndex = (config.yAxisKeysLeft.length + index) % config.colors.length;
              const color = config.colors[colorIndex];
              if (index % 3 === 0) return <Line yAxisId="right" key={key} type="monotone" dataKey={key} stroke={color} />;
              if (index % 3 === 1) return <Bar yAxisId="right" key={key} dataKey={key} fill={color} />;
              return <Area yAxisId="right" key={key} type="monotone" dataKey={key} fill={color} stroke={color} fillOpacity={0.6} />;
            })}
          </ComposedChart>
        );
       case ChartType.RADIAL_BAR:
        return (
            <RadialBarChart 
                {...commonProps}
                innerRadius="20%" 
                outerRadius="80%" 
                barSize={10}
            >
                <RadialBar 
                    background 
                    dataKey={config.yAxisKeysLeft[0]}
                    nameKey={config.xAxisKey}
                >
                 {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={config.colors[index % config.colors.length]} />
                 ))}
                </RadialBar>
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ color: tickFill }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
            </RadialBarChart>
        );
      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-2">
        <h2 className="text-lg md:text-xl font-bold" style={{ color: textColor || '#FFFFFF' }}>{config.title}</h2>
        {config.description && <p className="text-xs md:text-sm" style={{ color: textColor || '#94a3b8' }}>{config.description}</p>}
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
};