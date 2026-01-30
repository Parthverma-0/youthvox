
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { FeedbackInput, FeedbackAnalysis } from '../types';

interface DashboardProps {
  feedbacks: FeedbackInput[];
  analyses: FeedbackAnalysis[];
}

const Dashboard: React.FC<DashboardProps> = ({ feedbacks, analyses }) => {
  const stats = useMemo(() => {
    const total = feedbacks.length;
    const critical = analyses.filter(a => a.urgency.level === 'critical').length;
    const negative = analyses.filter(a => a.sentiment.label === 'negative').length;
    const resolvedEstimate = Math.floor(total * 0.4); // Mock data for now

    // Topic Distribution
    const topicMap: Record<string, number> = {};
    analyses.forEach(a => {
      a.topics.forEach(t => {
        topicMap[t.category] = (topicMap[t.category] || 0) + 1;
      });
    });
    const topicData = Object.entries(topicMap).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);

    // Sentiment Distribution
    const sentimentMap: Record<string, number> = { positive: 0, negative: 0, neutral: 0, mixed: 0 };
    analyses.forEach(a => {
      sentimentMap[a.sentiment.label]++;
    });
    const sentimentData = Object.entries(sentimentMap).map(([name, value]) => ({ name, value }));

    // Urgency Distribution
    const urgencyMap: Record<string, number> = { low: 0, medium: 0, high: 0, critical: 0 };
    analyses.forEach(a => {
      urgencyMap[a.urgency.level]++;
    });
    const urgencyData = Object.entries(urgencyMap).map(([name, value]) => ({ name, value }));

    return { total, critical, negative, resolvedEstimate, topicData, sentimentData, urgencyData };
  }, [feedbacks, analyses]);

  const COLORS = ['#6366f1', '#f43f5e', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Feedbacks', value: stats.total, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Critical Alerts', value: stats.critical, color: 'text-rose-600', bg: 'bg-rose-50' },
          { label: 'Negative Sentiment', value: stats.negative, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Projected Resolution', value: stats.resolvedEstimate, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((s, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border border-slate-200 bg-white shadow-sm`}>
            <p className="text-slate-500 text-sm font-medium">{s.label}</p>
            <p className={`text-3xl font-bold mt-2 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Breakdown */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6">Top Concerns by Topic</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.topicData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} axisLine={false} tickLine={false} className="text-xs font-medium" />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment & Urgency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-800 mb-4">Sentiment Distribution</h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.sentimentData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {stats.sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {stats.sentimentData.map((s, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                  <span className="text-xs text-slate-500 capitalize">{s.name}: {s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-800 mb-4">Urgency Levels</h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.urgencyData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {stats.urgencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {stats.urgencyData.map((u, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[(idx + 2) % COLORS.length] }}></div>
                  <span className="text-xs text-slate-500 capitalize">{u.name}: {u.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
