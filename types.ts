
export enum StudentType {
  SCHOOL = 'school',
  COLLEGE = 'college',
  UNIVERSITY = 'university'
}

export enum SubmissionType {
  TEXT = 'text',
  VOICE_TRANSCRIBED = 'voice_transcribed',
  ANONYMOUS = 'anonymous'
}

export interface StudentLocation {
  state: string;
  district: string;
  city: string;
}

export interface FeedbackInput {
  feedback_id: string;
  student_type: StudentType;
  institution_name?: string;
  location: StudentLocation;
  feedback_text: string;
  submission_type: SubmissionType;
  timestamp: string;
  rating?: number;
}

export interface TopicAnalysis {
  category: string;
  confidence: number;
  specific_issue: string;
}

export interface UrgencyAnalysis {
  level: 'low' | 'medium' | 'high' | 'critical';
  priority_score: number;
  reasoning: string;
}

export interface SentimentAnalysis {
  label: 'positive' | 'negative' | 'neutral' | 'mixed';
  score: number;
  intensity: 'low' | 'medium' | 'high' | 'critical';
}

export interface FeedbackAnalysis {
  feedback_id: string;
  sentiment: SentimentAnalysis;
  topics: TopicAnalysis[];
  urgency: UrgencyAnalysis;
  key_points: string[];
  suggested_action: string;
  similar_feedbacks: string[];
}

export interface TopIssue {
  topic: string;
  count: number;
  sentiment_breakdown: {
    negative: number;
    neutral: number;
    positive: number;
  };
  urgency_distribution: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  trending: 'increasing' | 'stable' | 'decreasing';
  most_affected_regions: string[];
}

export interface PolicyRecommendation {
  issue: string;
  recommendation: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimated_budget?: string;
  implementation_timeline: string;
  expected_impact: string;
  supporting_data: string;
}

export interface AggregatedInsight {
  analysis_period: string;
  total_feedbacks_analyzed: number;
  region: string;
  top_issues: TopIssue[];
  policy_recommendations: PolicyRecommendation[];
  emerging_trends: string[];
  success_stories: string[];
}
