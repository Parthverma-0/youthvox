
import React from 'react';
import { FeedbackInput, FeedbackAnalysis } from '../types';

interface FeedbackListProps {
  feedbacks: FeedbackInput[];
  analyses: FeedbackAnalysis[];
}

const FeedbackList: React.FC<FeedbackListProps> = ({ feedbacks, analyses }) => {
  const getAnalysis = (id: string) => analyses.find(a => a.feedback_id === id);

  const getUrgencyBadge = (level?: string) => {
    switch(level) {
      case 'critical': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'medium': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getSentimentBadge = (label?: string) => {
    switch(label) {
      case 'positive': return 'text-emerald-600';
      case 'negative': return 'text-rose-600';
      case 'mixed': return 'text-amber-600';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-4">
      {feedbacks.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-400">No student feedback collected yet.</p>
        </div>
      )}
      
      {feedbacks.map(f => {
        const analysis = getAnalysis(f.feedback_id);
        return (
          <div key={f.feedback_id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                    {f.institution_name?.charAt(0) || 'S'}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{f.institution_name || 'Anonymous Institution'}</h4>
                    <p className="text-xs text-slate-500">{f.location.city}, {f.location.state} • {new Date(f.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getUrgencyBadge(analysis?.urgency.level)}`}>
                    {analysis?.urgency.level || 'Processing...'}
                  </span>
                  <span className="bg-slate-50 text-slate-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                    {f.student_type}
                  </span>
                </div>
              </div>

              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">"{f.feedback_text}"</p>

              {analysis && (
                <div className="pt-4 border-t border-slate-50">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Key Themes</h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.topics.map((t, i) => (
                          <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-medium rounded border border-indigo-100">
                            {t.category}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sentiment</h5>
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-bold capitalize ${getSentimentBadge(analysis.sentiment.label)}`}>
                          {analysis.sentiment.label}
                        </span>
                        <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${analysis.sentiment.label === 'negative' ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${analysis.sentiment.score * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Actionable Point</h5>
                      <p className="text-xs text-slate-600 line-clamp-2">{analysis.suggested_action}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FeedbackList;
