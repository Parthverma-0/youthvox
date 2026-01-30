
import React from 'react';
import { AggregatedInsight } from '../types';

interface PolicyReportProps {
  insight: AggregatedInsight | null;
  onRefresh: () => void;
  isProcessing: boolean;
}

const PolicyReport: React.FC<PolicyReportProps> = ({ insight, onRefresh, isProcessing }) => {
  if (!insight) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.472a11.953 11.953 0 01-8.618-3.04m17.236 0A11.953 11.953 0 0012 21.472" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-slate-800">No Policy Report Available</h3>
        <p className="text-slate-500 mt-2 mb-8">Click the button below to generate systemic insights from all current feedback.</p>
        <button 
          onClick={onRefresh}
          disabled={isProcessing}
          className={`bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all ${isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'hover:bg-indigo-700'}`}
        >
          {isProcessing ? 'AI Generating Report...' : 'Generate New Policy Insights'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-500/30">Official Analysis Report</span>
              <h3 className="text-3xl font-bold mt-4">YouthVox Policy Intervention Draft</h3>
              <p className="text-slate-400 mt-2">Analysis Period: {insight.analysis_period} • Region: {insight.region}</p>
            </div>
            <div className="text-right">
              <p className="text-5xl font-bold text-indigo-400">{insight.total_feedbacks_analyzed}</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Data Points Integrated</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <section>
            <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3">1</span>
              Key Policy Recommendations
            </h4>
            <div className="space-y-4">
              {insight.policy_recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <h5 className="font-bold text-slate-800 text-lg leading-tight">{rec.issue}</h5>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${rec.priority === 'critical' || rec.priority === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'}`}>
                      {rec.priority} Priority
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">{rec.recommendation}</p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expected Impact</p>
                      <p className="text-xs text-indigo-600 font-medium">{rec.expected_impact}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Timeline</p>
                      <p className="text-xs text-slate-600 font-medium">{rec.implementation_timeline}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section>
            <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center mr-3">2</span>
              Emerging Trends
            </h4>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <ul className="space-y-4">
                {insight.emerging_trends.map((trend, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5"></div>
                    <span className="text-sm text-slate-600 leading-tight">{trend}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <h4 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">3</span>
              Success Stories
            </h4>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <ul className="space-y-4">
                {insight.success_stories.map((story, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-slate-600 leading-tight">{story}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PolicyReport;
