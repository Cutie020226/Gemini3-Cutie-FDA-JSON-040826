import React from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { Activity, Gauge, Cloud, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardProps {
  tokenUsage: number;
  maxTokens: number;
  seConfidence: number;
  entities: any[];
  radarData?: any[];
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  tokenUsage, 
  maxTokens, 
  seConfidence, 
  entities,
  radarData = [
    { subject: 'Admin', A: 120, fullMark: 150 },
    { subject: 'Clinical', A: 98, fullMark: 150 },
    { subject: 'Software', A: 86, fullMark: 150 },
    { subject: 'Testing', A: 99, fullMark: 150 },
    { subject: 'Hardware', A: 85, fullMark: 150 },
  ]
}) => {
  const tokenPercentage = (tokenUsage / maxTokens) * 100;
  const pieData = [
    { name: 'Used', value: tokenUsage },
    { name: 'Remaining', value: maxTokens - tokenUsage },
  ];

  const entityCloud = entities.slice(0, 15).map(e => ({
    name: e.name,
    value: Math.floor(Math.random() * 50) + 10
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Token Usage Gauge */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <Gauge className="w-4 h-4 text-blue-400" />
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">Token Consumption</h4>
        </div>
        <div className="w-full h-40 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                startAngle={180}
                endAngle={0}
                paddingAngle={5}
                dataKey="value"
              >
                <Cell fill="#3b82f6" />
                <Cell fill="rgba(255,255,255,0.1)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
            <span className="text-2xl font-bold">{Math.round(tokenPercentage)}%</span>
            <span className="text-[10px] opacity-50">{tokenUsage}/{maxTokens}</span>
          </div>
        </div>
      </div>

      {/* SE Confidence Meter */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <Zap className="w-4 h-4 text-yellow-400" />
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">SE Confidence Meter</h4>
        </div>
        <div className="w-full h-40 flex items-center justify-center">
          <div className="relative w-32 h-32 rounded-full border-8 border-white/5 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={351.85}
                strokeDashoffset={351.85 * (1 - seConfidence / 100)}
                className="text-yellow-400 transition-all duration-1000"
              />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold">{seConfidence}%</span>
              <span className="text-[10px] opacity-50 uppercase tracking-tighter">Substantial Equivalence</span>
            </div>
          </div>
        </div>
      </div>

      {/* SE Gap Radar */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <Activity className="w-4 h-4 text-pink-400" />
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">SE Gap Radar</h4>
        </div>
        <div className="w-full h-40">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 8 }} />
              <Radar
                name="Device"
                dataKey="A"
                stroke="#ec4899"
                fill="#ec4899"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Entity Cloud */}
      <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4 self-start">
          <Cloud className="w-4 h-4 text-purple-400" />
          <h4 className="text-xs font-bold uppercase tracking-widest opacity-70">Entity Cloud</h4>
        </div>
        <div className="w-full h-40 flex flex-wrap gap-2 justify-center items-center overflow-hidden p-2">
          {entityCloud.length > 0 ? entityCloud.map((e, i) => (
            <span 
              key={i} 
              className="px-2 py-1 bg-white/10 rounded-md text-[8px] font-bold uppercase tracking-tighter border border-white/5 hover:bg-white/20 transition-colors"
              style={{ fontSize: `${Math.max(8, e.value / 3)}px` }}
            >
              {e.name}
            </span>
          )) : (
            <span className="text-[10px] opacity-30 italic">No entities extracted yet</span>
          )}
        </div>
      </div>
    </div>
  );
};
