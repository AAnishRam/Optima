import { useState, useCallback } from "react";
import { useAuth } from "./use-auth";

export interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  data?: any;
}

export interface OptimaResponse {
  response_type:
    | "cost_analysis"
    | "optimization_recommendation"
    | "scenario_simulation"
    | "department_breakdown"
    | "general_advice";
  message: string;
  data: {
    summary: string;
    departments: Array<{
      name: string;
      monthly_spend: number;
      primary_models: string[];
      optimization_potential: number;
    }>;
    recommendations: Array<{
      title: string;
      description: string;
      impact: "high" | "medium" | "low";
      estimated_savings: number;
      implementation_effort: "easy" | "moderate" | "complex";
      department: string;
    }>;
    current_metrics: {
      total_monthly_spend: number;
      growth_rate: number;
      top_cost_driver: string;
      efficiency_score: number;
    };
  };
  follow_up_suggestions: string[];
  timestamp: string;
}

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>("");
  const { user } = useAuth();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!user || !content.trim()) return;

      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: content.trim(),
        sender: "user",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${await user.getIdToken()}`,
            "x-user-email": user.email || "",
          },
          body: JSON.stringify({
            message: content.trim(),
            sessionId: sessionId,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Update session ID if it's new
        if (data.sessionId && data.sessionId !== sessionId) {
          setSessionId(data.sessionId);
        }

        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content:
            data.message ||
            "Sorry, I encountered an error processing your request.",
          sender: "assistant",
          timestamp: new Date(),
          data: data.data,
        };

        // Use functional update to avoid potential race conditions
        setMessages((prev) => {
          const newMessages = [...prev, assistantMessage];
          return newMessages;
        });

        setIsLoading(false); // Set loading to false immediately after adding message
      } catch (error) {
        console.error("Error sending message:", error);

        const errorMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content:
            "Sorry, I encountered an error processing your request. Please try again.",
          sender: "assistant",
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, errorMessage]);
        setIsLoading(false); // Set loading to false immediately after adding error message
      } finally {
        // Remove the finally block's setIsLoading since we're handling it above
      }
    },
    [user, sessionId]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setSessionId("");
  }, []);

  const initializeChat = useCallback(() => {
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: "welcome",
        content:
          "Hi! I'm Optima, your AI cost optimization advisor. I'm here to help you reduce your cloud and AI expenses while maintaining performance. What brings you here today?",
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [messages.length]);

  return {
    messages,
    isLoading,
    sendMessage,
    clearChat,
    initializeChat,
    sessionId,
  };
};
