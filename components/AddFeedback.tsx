
import React, { useState } from 'react';
import { FeedbackInput, StudentType, SubmissionType } from '../types';
import { INDIAN_STATES } from '../constants';

interface AddFeedbackProps {
  onSubmit: (feedback: FeedbackInput) => void;
  isProcessing: boolean;
}

const AddFeedback: React.FC<AddFeedbackProps> = ({ onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    institution_name: '',
    student_type: StudentType.COLLEGE,
    state: INDIAN_STATES[0],
    city: '',
    feedback_text: '',
    rating: 3,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newFeedback: FeedbackInput = {
      feedback_id: `fb-${Math.random().toString(36).substr(2, 9)}`,
      student_type: formData.student_type,
      institution_name: formData.institution_name,
      location: {
        state: formData.state,
        district: formData.city, // simplified
        city: formData.city,
      },
      feedback_text: formData.feedback_text,
      submission_type: SubmissionType.TEXT,
      timestamp: new Date().toISOString(),
      rating: formData.rating,
    };
    onSubmit(newFeedback);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800 mb-6">Submit New Student Feedback</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Institution Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Government College"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={formData.institution_name}
              onChange={e => setFormData({...formData, institution_name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Education Level</label>
            <select 
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={formData.student_type}
              onChange={e => setFormData({...formData, student_type: e.target.value as StudentType})}
            >
              <option value={StudentType.SCHOOL}>School</option>
              <option value={StudentType.COLLEGE}>College</option>
              <option value={StudentType.UNIVERSITY}>University</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">State</label>
            <select 
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={formData.state}
              onChange={e => setFormData({...formData, state: e.target.value})}
            >
              {INDIAN_STATES.map(state => <option key={state} value={state}>{state}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">City</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Mumbai"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={formData.city}
              onChange={e => setFormData({...formData, city: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Feedback Content</label>
          <textarea 
            required
            rows={5}
            placeholder="Detailed description of the issue or suggestion..."
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all resize-none"
            value={formData.feedback_text}
            onChange={e => setFormData({...formData, feedback_text: e.target.value})}
          ></textarea>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">General Rating (1-5)</label>
          <div className="flex space-x-4 items-center">
            {[1, 2, 3, 4, 5].map(num => (
              <button 
                key={num}
                type="button"
                onClick={() => setFormData({...formData, rating: num})}
                className={`w-10 h-10 rounded-full border transition-all ${formData.rating === num ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-400 border-slate-200 hover:border-indigo-400'}`}
              >
                {num}
              </button>
            ))}
            <span className="text-xs text-slate-500 italic ml-4">
              {formData.rating === 1 ? 'Very Dissatisfied' : formData.rating === 5 ? 'Extremely Satisfied' : 'Neutral'}
            </span>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isProcessing}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1'}`}
        >
          {isProcessing ? 'Processing with YouthVox AI...' : 'Submit Feedback for Analysis'}
        </button>
      </form>
    </div>
  );
};

export default AddFeedback;
