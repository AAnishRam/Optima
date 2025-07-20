import React, { useEffect, useRef, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User } from "lucide-react";
import { useChat, ChatMessage } from "@/hooks/use-chat";
import { CostAnalysisCard } from "./cost-analysis-card";
import { format } from "date-fns";

// Function to safely render HTML content from AI responses
const renderHTMLContent = (content: string) => {
  // Clean and format the content
  let formatted = content
    // First handle strong tags
    .replace(
      /<strong>(.*?)<\/strong>/g,
      '<strong class="font-bold text-optima-cream">$1</strong>'
    )
    // Convert newlines to HTML line breaks
    .replace(/\n/g, "<br>")
    // Add proper spacing for numbered lists
    .replace(/<br>(\d+)\.\s+/g, "<br><br>$1. ")
    // Add proper spacing for bullet points
    .replace(/<br>-\s+/g, "<br>• ")
    // Add spacing around key sections
    .replace(
      /(Here's a breakdown|This plan will help|Would you like more)/g,
      "<br><br>$1"
    )
    // Clean up multiple consecutive breaks
    .replace(/(<br>\s*){3,}/g, "<br><br>")
    // Remove leading breaks
    .replace(/^(<br>\s*)+/, "");

  return { __html: formatted };
};

// Memoized message component to prevent unnecessary re-renders
const MessageComponent = React.memo(({ message }: { message: ChatMessage }) => {
  const isUser = message.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`flex max-w-[80%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        } gap-3`}
      >
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isUser ? "bg-optima-sage" : "bg-optima-gray"
          }`}
        >
          {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        </div>

        <div className="flex-grow">
          <Card
            className={`${
              isUser
                ? "bg-optima-sage text-optima-dark"
                : "bg-optima-gray border-optima-sage/20"
            }`}
          >
            <CardContent className="p-3">
              {isUser ? (
                <p className="text-sm text-optima-dark">{message.content}</p>
              ) : (
                <div
                  className="text-sm text-optima-cream chat-message-content"
                  dangerouslySetInnerHTML={renderHTMLContent(message.content)}
                />
              )}

              {/* Render structured data for AI responses */}
              {!isUser && message.data && (
                <div className="mt-4">
                  <CostAnalysisCard data={message.data} />
                </div>
              )}

              {/* Show raw data for debugging if structured data fails */}
              {!isUser &&
                message.data &&
                process.env.NODE_ENV === "development" && (
                  <details className="mt-2">
                    <summary className="text-xs text-optima-cream/40 cursor-pointer">
                      Debug Data
                    </summary>
                    <pre className="text-xs text-optima-cream/60 mt-2 p-2 bg-optima-dark/30 rounded overflow-auto">
                      {JSON.stringify(message.data, null, 2)}
                    </pre>
                  </details>
                )}

              <div
                className={`text-xs mt-2 ${
                  isUser ? "text-optima-dark/70" : "text-optima-cream/50"
                }`}
              >
                {format(message.timestamp, "HH:mm")}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
});

MessageComponent.displayName = "MessageComponent";

export function ChatInterface() {
  const { messages, isLoading, sendMessage, initializeChat } = useChat();
  const [inputValue, setInputValue] = React.useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  useEffect(() => {
    // Use immediate scroll instead of smooth scroll for faster response
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      await sendMessage(inputValue);
      setInputValue("");
    }
  };

  // Memoize the rendered messages to prevent unnecessary re-renders
  const renderedMessages = useMemo(() => {
    return messages.map((message) => (
      <MessageComponent key={message.id} message={message} />
    ));
  }, [messages]);

  return (
    <div className="flex flex-col h-[600px] bg-optima-dark rounded-lg border border-optima-sage/20">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {renderedMessages}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="flex max-w-[80%] flex-row gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-optima-gray">
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex-grow">
                <Card className="bg-optima-gray border-optima-sage/20">
                  <CardContent className="p-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-optima-sage rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-optima-sage rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-optima-sage rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-optima-sage/20 p-4">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            type="text"
            placeholder="Ask about cost optimization..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-optima-gray border-optima-sage/30 text-optima-cream placeholder:text-optima-cream/50 focus:border-optima-sage"
          />
          <Button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-optima-sage hover:bg-optima-sage/80 text-optima-dark"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>

        {/* Quick suggestions */}
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            "Show my current costs",
            "Optimize AI model usage",
            "Department breakdown",
            "Savings recommendations",
          ].map((suggestion) => (
            <Button
              key={suggestion}
              variant="outline"
              size="sm"
              onClick={() => setInputValue(suggestion)}
              disabled={isLoading}
              className="text-xs border-optima-sage/30 text-optima-cream/70 hover:bg-optima-sage/10"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
