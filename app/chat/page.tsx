"use client";

import { useAuth } from "@/hooks/use-auth";
import ProtectedRoute from "@/components/protected-route";
import { ChatInterface } from "@/components/chat/chat-interface";
import { Metadata } from "next";

// Note: Since this is a client component, metadata is handled in layout
// For server components, you would export metadata like this:
// export const metadata: Metadata = {
//   title: 'Chat with Optima',
//   description: 'Get personalized cost optimization insights and recommendations from your AI advisor.',
// };

export default function ChatPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-optima-dark to-optima-gray">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-optima-cream mb-4">
                Chat with Optima
              </h1>
              <p className="text-optima-cream/70 text-lg max-w-2xl mx-auto">
                Your AI-powered cost optimization advisor. Ask about cloud
                costs, AI model usage, department breakdowns, and get
                personalized recommendations.
              </p>
            </div>

            {/* User Greeting */}
            {user && (
              <div className="bg-optima-sage/10 border border-optima-sage/20 rounded-lg p-4 mb-6">
                <p className="text-optima-cream">
                  Welcome back,{" "}
                  <span className="font-semibold text-optima-sage">
                    {user.displayName || user.email}
                  </span>
                  ! I'm ready to help optimize your costs.
                </p>
              </div>
            )}

            {/* Chat Interface */}
            <ChatInterface />

            {/* Quick Tips */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-optima-dark/50 border border-optima-sage/20 rounded-lg p-4">
                <h3 className="text-optima-cream font-semibold mb-2">
                  💡 Quick Tips
                </h3>
                <ul className="text-optima-cream/70 text-sm space-y-1">
                  <li>• Ask specific questions about your departments</li>
                  <li>• Request cost breakdowns and analysis</li>
                  <li>• Get model optimization recommendations</li>
                  <li>• Simulate savings scenarios</li>
                </ul>
              </div>

              <div className="bg-optima-dark/50 border border-optima-sage/20 rounded-lg p-4">
                <h3 className="text-optima-cream font-semibold mb-2">
                  🎯 Example Questions
                </h3>
                <ul className="text-optima-cream/70 text-sm space-y-1">
                  <li>• "Show me our monthly AI costs"</li>
                  <li>• "Which department spends the most?"</li>
                  <li>• "How can we optimize Nova Pro usage?"</li>
                  <li>• "What are our top cost drivers?"</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
