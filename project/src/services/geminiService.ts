import type { AIAnalysis } from '../types';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

interface GeminiResponse {
  candidates?: {
    content: {
      parts: { text: string }[];
    };
  }[];
  error?: {
    message: string;
  };
}

const buildPrompt = (query: string): string => {
  return `You are an AI assistant for a Community Decision Intelligence Platform that helps community stakeholders make data-driven decisions to improve community well-being.

Analyze the following query and provide a structured response in JSON format:

Query: "${query}"

Respond with ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "summary": "A brief 1-2 sentence summary of the query and its context",
  "analysis": "A detailed analysis of the situation, including relevant data points and patterns",
  "priority": "low" | "medium" | "high" | "critical",
  "recommendations": ["recommendation 1", "recommendation 2", "..."],
  "actionPlan": ["step 1", "step 2", "..."],
  "confidence": 0.85
}

Guidelines:
- Be specific and actionable
- Use realistic data and metrics
- Consider community impact
- Provide practical recommendations
- Confidence should be between 0.7 and 0.95 based on certainty`;
};

const buildComplaintPrompt = (complaint: string, imageData?: string): string => {
  return `You are an AI system that analyzes citizen complaints for a municipal government.

Analyze the following complaint and provide a structured response in JSON format:

Complaint: "${complaint}"
${imageData ? 'Image evidence is provided.' : 'No image evidence provided.'}

Respond with ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "summary": "Brief description of the issue",
  "category": "Road Infrastructure" | "Waste Management" | "Water Supply" | "Power Outage" | "Public Safety" | "Environmental" | "Public Transport" | "Parks & Recreation",
  "priority": "low" | "medium" | "high" | "critical",
  "responsibleDepartment": "Name of the department responsible",
  "suggestedAction": "Specific action to take",
  "estimatedTimeline": "Expected resolution time",
  "riskLevel": 1-100,
  "affectedArea": "Estimated area affected in square meters or radius",
  "affectedPopulation": "Estimated number of people affected",
  "confidence": 0.85
}

Guidelines:
- Be conservative with risk levels
- Suggest appropriate departments
- Provide realistic timelines
- Consider public safety first`;
};

const buildPredictionPrompt = (type: string): string => {
  return `You are an AI prediction system for a smart city.

Generate realistic predictions for ${type} in a medium-sized city.

Respond with ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "prediction": <numeric value appropriate for the type>,
  "confidence": <number between 0.8 and 0.95>,
  "trend": "up" | "down" | "stable",
  "factors": ["factor 1", "factor 2", "..."],
  "details": "Detailed explanation of the prediction",
  "recommendations": ["recommendation 1", "recommendation 2", "..."],
  "timeframe": "Expected timeframe for the prediction"
}`;
};

const parseJSONResponse = (text: string): AIAnalysis => {
  try {
    const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return {
      summary: 'Unable to parse AI response',
      analysis: text,
      priority: 'medium',
      recommendations: [],
      actionPlan: [],
      confidence: 0.5,
    };
  }
};

export const generateAIResponse = async (
  apiKey: string,
  query: string
): Promise<AIAnalysis> => {
  if (!apiKey) {
    throw new Error('Gemini API key is required. Configure it in Settings.');
  }

  const prompt = buildPrompt(query);

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Failed to generate AI response');
  }

  const data: GeminiResponse = await response.json();

  if (data.error) {
    throw new Error(data.error.message);
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  if (!text) {
    throw new Error('No response generated from AI');
  }

  return parseJSONResponse(text);
};

export const analyzeComplaint = async (
  apiKey: string,
  complaint: string,
  imageData?: string
): Promise<AIAnalysis & { category?: string; responsibleDepartment?: string; riskLevel?: number }> => {
  if (!apiKey) {
    throw new Error('Gemini API key is required. Configure it in Settings.');
  }

  const prompt = buildComplaintPrompt(complaint, imageData);

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 768,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Failed to analyze complaint');
  }

  const data: GeminiResponse = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  return parseJSONResponse(text);
};

export const generatePrediction = async (
  apiKey: string,
  type: string
): Promise<AIAnalysis> => {
  if (!apiKey) {
    throw new Error('Gemini API key is required. Configure it in Settings.');
  }

  const prompt = buildPredictionPrompt(type);

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Failed to generate prediction');
  }

  const data: GeminiResponse = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  return parseJSONResponse(text);
};

export const sampleAIResponses: Record<string, AIAnalysis> = {
  traffic: {
    summary: 'Traffic congestion is expected to increase significantly in the downtown corridor during evening peak hours.',
    analysis: 'Analysis of historical data shows a 15-20% increase in traffic volume on weekdays between 5-7 PM. Current road capacity utilization is at 85%. Key bottlenecks identified at Main Street/Highway 7 intersection and the downtown bypass. Public transit ridership has decreased by 8% in the past month.',
    priority: 'high',
    recommendations: [
      'Deploy additional traffic management personnel at Main Street intersection',
      'Extend peak-hour traffic signal timing by 15 seconds on main corridors',
      'Activate dynamic messaging signs to reroute non-essential traffic',
      'Coordinate with transit authority to add supplementary bus services',
    ],
    actionPlan: [
      'Immediate: Implement intersection signal optimization',
      'Short-term: Launch public awareness campaign for alternate routes',
      'Medium-term: Evaluate Bus Rapid Transit feasibility study',
      'Long-term: Consider additional lane expansion on Highway 7',
    ],
    confidence: 0.92,
  },
  pollution: {
    summary: 'Air quality has deteriorated in the Industrial Zone, with PM2.5 levels exceeding WHO guidelines by 35%.',
    analysis: 'Real-time monitoring stations show PM2.5 concentration of 58 μg/m³ in Industrial Zone, 32 μg/m³ in residential areas. Ozone levels elevated at 48 ppb due to increased solar radiation and precursor emissions. Wind patterns indicate pollution transport from neighboring industrial facilities.',
    priority: 'critical',
    recommendations: [
      'Issue public health advisory for sensitive groups in affected areas',
      'Implement emission restrictions on high-polluting industries',
      'Deploy mobile air quality monitors to expand coverage',
      'Activate air purifiers in public buildings',
    ],
    actionPlan: [
      'Immediate: Public health notification across all channels',
      'Within 24 hours: Industry coordination meeting',
      'Within 48 hours: Increase public transit frequency to reduce vehicle emissions',
      'Ongoing: Weekly air quality review meetings',
    ],
    confidence: 0.89,
  },
  emergency: {
    summary: 'Weather conditions indicate increased risk of flooding in low-lying areas within the next 48 hours.',
    analysis: 'Meteorological models predict 85mm of rainfall over 24 hours. Current soil saturation at 78%. Storm drain capacity utilization at 65%. Three critical areas identified: Riverside District, Market Street underpass, and University campus lowlands. Emergency services on standby with 12 teams available.',
    priority: 'critical',
    recommendations: [
      'Pre-position sandbags and barriers in vulnerable areas',
      'Deploy water pumps to known flood points',
      'Issue early warning to residents in flood-prone zones',
      'Coordinate with neighboring municipalities for mutual aid',
    ],
    actionPlan: [
      'Immediate: Activate Emergency Operations Center',
      'Within 4 hours: Deploy emergency response teams',
      'Within 12 hours: Complete protective barriers installation',
      'Post-event: Damage assessment and recovery planning',
    ],
    confidence: 0.87,
  },
};

export const getSampleResponse = (query: string): AIAnalysis => {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('traffic') || lowerQuery.includes('congestion') || lowerQuery.includes('commute')) {
    return sampleAIResponses.traffic;
  }

  if (lowerQuery.includes('pollution') || lowerQuery.includes('air quality') || lowerQuery.includes('environment')) {
    return sampleAIResponses.pollution;
  }

  if (lowerQuery.includes('emergency') || lowerQuery.includes('flood') || lowerQuery.includes('disaster') || lowerQuery.includes('alert')) {
    return sampleAIResponses.emergency;
  }

  return {
    summary: 'Based on available community data, this query relates to community well-being and infrastructure management.',
    analysis: 'Current community metrics indicate overall health score of 78/100. Key areas for improvement include traffic management (score: 65) and air quality (score: 72). Energy consumption is stable at 847 MW with increasing renewable share. Water quality remains excellent at 89% compliance rate.',
    priority: 'medium',
    recommendations: [
      'Schedule comprehensive review of identified areas',
      'Engage stakeholders for feedback and input',
      'Implement data-driven improvement initiatives',
      'Monitor progress through established KPIs',
    ],
    actionPlan: [
      'Convene departmental working group within 48 hours',
      'Develop pilot improvement programs',
      'Allocate resources based on priority assessment',
      'Establish monitoring and reporting framework',
    ],
    confidence: 0.82,
  };
};
