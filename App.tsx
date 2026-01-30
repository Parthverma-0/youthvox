
import React, { useState, useEffect } from 'react';
import { FeedbackInput, FeedbackAnalysis, AggregatedInsight, StudentType, SubmissionType } from './types';
import { analyzeFeedback, generateAggregatedInsights } from './geminiService';
import { Icons } from './constants';
import Dashboard from './components/Dashboard';
import FeedbackList from './components/FeedbackList';
import AddFeedback from './components/AddFeedback';
import PolicyReport from './components/PolicyReport';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'feedback' | 'add' | 'policy'>('dashboard');
  const [feedbacks, setFeedbacks] = useState<FeedbackInput[]>([]);
  const [analyses, setAnalyses] = useState<FeedbackAnalysis[]>([]);
  const [insight, setInsight] = useState<AggregatedInsight | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Initial mock data to make the app look populated
  useEffect(() => {
    const mockFeedbacks: FeedbackInput[] = [
      {
        feedback_id: "fb-001",
        student_type: StudentType.UNIVERSITY,
        institution_name: "Delhi University",
        location: { state: "Delhi", district: "North Delhi", city: "Delhi" },
        feedback_text: "The hostel rooms are very small and there is a lot of dampness on walls. It is making students sick.",
        submission_type: SubmissionType.TEXT,
        timestamp: new Date().toISOString(),
        rating: 2
      },
      {
        feedback_id: "fb-002",
        student_type: StudentType.COLLEGE,
        institution_name: "IIT Madras",
        location: { state: "Tamil Nadu", district: "Chennai", city: "Chennai" },
        feedback_text: "Extremely high academic pressure. We need more mental health counseling and peer support groups.",
        submission_type: SubmissionType.TEXT,
        timestamp: new Date().toISOString(),
        rating: 3
      }
    ];
    setFeedbacks(mockFeedbacks);
    
    // Simulate processing for initial feedback
    const processInitial = async () => {
      setIsProcessing(true);
      const res1 = await analyzeFeedback(mockFeedbacks[0]);
      const res2 = await analyzeFeedback(mockFeedbacks[1]);
      setAnalyses([res1, res2]);
      setIsProcessing(false);
    };
    processInitial();
  }, []);

  const handleAddFeedback = async (newFeedback: FeedbackInput) => {
    setFeedbacks(prev => [newFeedback, ...prev]);
    setIsProcessing(true);
    try {
      const analysis = await analyzeFeedback(newFeedback);
      setAnalyses(prev => [analysis, ...prev]);
      setActiveTab('feedback');
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGeneratePolicy = async () => {
    if (feedbacks.length === 0) return;
    setIsProcessing(true);
    try {
      const result = await generateAggregatedInsights(feedbacks, analyses);
      setInsight(result);
      setActiveTab('policy');
    } catch (error) {
      console.error("Aggregation failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">YouthVox AI</h1>
          <p className="text-slate-400 text-xs mt-1 uppercase tracking-wider font-semibold">Policy Insight System</p>
        </div>
        
        <nav className="flex-1 mt-4 px-3 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Icons.Dashboard />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('feedback')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'feedback' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Icons.Feedback />
            <span>Feedbacks</span>
          </button>
          <button 
            onClick={() => setActiveTab('policy')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'policy' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Icons.Policy />
            <span>Policy Reports</span>
          </button>
          <div className="pt-4 border-t border-slate-800 mt-4">
            <button 
              onClick={() => setActiveTab('add')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'add' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <Icons.Add />
              <span>Submit Feedback</span>
            </button>
          </div>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold">GO</div>
            <div className="text-sm">
              <p className="font-medium">Gov. Authority</p>
              <p className="text-xs text-slate-400">Education Dept.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 overflow-y-auto relative">
        {isProcessing && (
          <div className="absolute top-0 left-0 w-full h-1 bg-indigo-200 overflow-hidden z-50">
            <div className="h-full bg-indigo-600 animate-[loading_1.5s_infinite_linear]"></div>
          </div>
        )}
        
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold capitalize">{activeTab.replace('_', ' ')}</h2>
          <div className="flex items-center space-x-4">
             {activeTab === 'policy' && !insight && (
                <button 
                  onClick={handleGeneratePolicy}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  Generate Aggregated Insight
                </button>
             )}
             <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">System Live</span>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && <Dashboard feedbacks={feedbacks} analyses={analyses} />}
          {activeTab === 'feedback' && <FeedbackList feedbacks={feedbacks} analyses={analyses} />}
          {activeTab === 'add' && <AddFeedback onSubmit={handleAddFeedback} isProcessing={isProcessing} />}
          {activeTab === 'policy' && <PolicyReport insight={insight} onRefresh={handleGeneratePolicy} isProcessing={isProcessing} />}
        </div>
      </main>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;
