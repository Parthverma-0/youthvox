
import { GoogleGenAI, Type } from "@google/genai";
import { FeedbackInput, FeedbackAnalysis, AggregatedInsight } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const INDIVIDUAL_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    feedback_id: { type: Type.STRING },
    sentiment: {
      type: Type.OBJECT,
      properties: {
        label: { type: Type.STRING },
        score: { type: Type.NUMBER },
        intensity: { type: Type.STRING },
      },
      required: ["label", "score", "intensity"],
    },
    topics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          specific_issue: { type: Type.STRING },
        },
        required: ["category", "confidence", "specific_issue"],
      },
    },
    urgency: {
      type: Type.OBJECT,
      properties: {
        level: { type: Type.STRING },
        priority_score: { type: Type.NUMBER },
        reasoning: { type: Type.STRING },
      },
      required: ["level", "priority_score", "reasoning"],
    },
    key_points: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    suggested_action: { type: Type.STRING },
    similar_feedbacks: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ["feedback_id", "sentiment", "topics", "urgency", "key_points", "suggested_action"],
};

const AGGREGATED_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    analysis_period: { type: Type.STRING },
    total_feedbacks_analyzed: { type: Type.NUMBER },
    region: { type: Type.STRING },
    top_issues: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          count: { type: Type.NUMBER },
          sentiment_breakdown: {
            type: Type.OBJECT,
            properties: {
              negative: { type: Type.NUMBER },
              neutral: { type: Type.NUMBER },
              positive: { type: Type.NUMBER },
            },
          },
          urgency_distribution: {
            type: Type.OBJECT,
            properties: {
              critical: { type: Type.NUMBER },
              high: { type: Type.NUMBER },
              medium: { type: Type.NUMBER },
              low: { type: Type.NUMBER },
            },
          },
          trending: { type: Type.STRING },
          most_affected_regions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
      },
    },
    policy_recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          issue: { type: Type.STRING },
          recommendation: { type: Type.STRING },
          priority: { type: Type.STRING },
          estimated_budget: { type: Type.STRING },
          implementation_timeline: { type: Type.STRING },
          expected_impact: { type: Type.STRING },
          supporting_data: { type: Type.STRING },
        },
      },
    },
    emerging_trends: { type: Type.ARRAY, items: { type: Type.STRING } },
    success_stories: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["analysis_period", "total_feedbacks_analyzed", "top_issues", "policy_recommendations"],
};

export const analyzeFeedback = async (input: FeedbackInput): Promise<FeedbackAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following student feedback for the YouthVox platform:\n${JSON.stringify(input)}`,
    config: {
      systemInstruction: "You are an expert student feedback analyst for the Indian education system. Extract key insights, sentiment, topics, and urgency scores.",
      responseMimeType: "application/json",
      responseSchema: INDIVIDUAL_ANALYSIS_SCHEMA,
    },
  });
  return JSON.parse(response.text || "{}");
};

export const generateAggregatedInsights = async (feedbacks: FeedbackInput[], analyses: FeedbackAnalysis[]): Promise<AggregatedInsight> => {
  const combinedData = feedbacks.map(f => ({
    ...f,
    analysis: analyses.find(a => a.feedback_id === f.feedback_id)
  }));

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Generate aggregated policy insights from these feedbacks and their analyses:\n${JSON.stringify(combinedData)}`,
    config: {
      systemInstruction: "You are a senior policy advisor for the Indian Ministry of Education. Aggregate student feedback to identify systemic issues and recommend actionable policy interventions.",
      responseMimeType: "application/json",
      responseSchema: AGGREGATED_ANALYSIS_SCHEMA,
    },
  });
  return JSON.parse(response.text || "{}");
};
