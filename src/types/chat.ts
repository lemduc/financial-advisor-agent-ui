export interface ChatRequest {
  message: string;
  session_id?: string;
  user_id?: string;
}

export interface ChatResponse {
  message: string;
  session_id: string;
  timestamp: string;
  analysis_type: string | null;
  confidence: string | null;
  citations: string[];
  disclaimer: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  citations?: string[];
  analysisType?: string;
  confidence?: string;
  disclaimer?: string;
}
