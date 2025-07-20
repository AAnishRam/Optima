"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";
import {
  Send,
  Sparkles,
  TrendingDown,
  DollarSign,
  BarChart3,
  Zap,
  ArrowRight,
  MessageCircle,
  Users,
  Shield,
  Clock,
  LogOut,
  UserCircle,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export default function OptimaAI() {
  const { user, logout, loading } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize messages after component mounts to avoid hydration issues
  useEffect(() => {
    setMessages([
      {
        id: "1",
        content:
          "Hello! I'm Optima, your AI Cost Optimization Advisor. I help enterprise teams reduce costs and maximize efficiency through intelligent analysis. How can I help optimize your organization today?",
        isUser: false,
        timestamp: new Date(),
      },
    ]);
    setIsInitialized(true);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content:
          "I understand you're looking to optimize costs. Based on your query, I can analyze your current infrastructure, identify cost-saving opportunities, and provide actionable recommendations. Would you like me to start with a specific area like cloud resources, software licenses, or operational processes?",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const quickActions = [
    {
      icon: TrendingDown,
      label: "Analyze Cloud Costs",
      description: "Review your cloud infrastructure spending",
    },
    {
      icon: DollarSign,
      label: "License Optimization",
      description: "Optimize software license usage",
    },
    {
      icon: BarChart3,
      label: "Cost Forecasting",
      description: "Predict future spending patterns",
    },
    {
      icon: Zap,
      label: "Quick Audit",
      description: "Get instant cost-saving insights",
    },
  ];

  // Show loading state while auth is initializing to prevent hydration mismatch
  if (loading || !isInitialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-optima-sage to-optima-cream rounded-lg flex items-center justify-center shadow-lg mb-4 mx-auto">
            <Sparkles className="w-8 h-8 text-optima-dark animate-pulse" />
          </div>
          <div className="text-optima-cream">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-optima-sage/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-to-bl from-optima-cream/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-tr from-optima-sage/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="border-b border-optima-sage/20 bg-optima-dark/95 backdrop-blur-xl sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-optima-sage to-optima-cream rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-optima-dark" />
              </div>
              <span className="text-xl font-semibold text-optima-cream">
                Optima
              </span>
              <Badge
                variant="secondary"
                className="bg-optima-sage/20 text-optima-cream border-optima-sage/30 backdrop-blur-sm"
              >
                AI Advisor
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              {!loading && user ? (
                <>
                  <span className="text-sm text-optima-cream/60 hidden sm:inline">
                    Welcome, {user.displayName || user.email}
                  </span>
                  <Button
                    onClick={logout}
                    variant="ghost"
                    size="sm"
                    className="text-optima-cream hover:bg-optima-sage/20"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                !loading && (
                  <>
                    <Link href="/signin">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-optima-cream hover:bg-optima-sage/20"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/signup">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark shadow-lg font-medium"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </>
                )
              )}
              <Link href="/chat">
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark shadow-lg font-medium"
                >
                  Try Optima AI
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center space-x-2 bg-optima-sage/20 text-optima-cream px-4 py-2 rounded-full text-sm font-medium mb-6 border border-optima-sage/30 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Cost Optimization</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-optima-cream mb-6 leading-tight">
            {user ? (
              <>
                Welcome back to
                <span className="bg-gradient-to-r from-optima-sage to-optima-cream bg-clip-text text-transparent block">
                  Optima AI
                </span>
              </>
            ) : (
              <>
                Optimize Your Enterprise
                <span className="bg-gradient-to-r from-optima-sage to-optima-cream bg-clip-text text-transparent block">
                  Costs with AI
                </span>
              </>
            )}
          </h1>
          <p className="text-xl text-optima-cream/80 max-w-3xl mx-auto mb-8 leading-relaxed">
            {user
              ? `Ready to continue optimizing your costs? Let's analyze your infrastructure and find new savings opportunities.`
              : `Reduce operational expenses by up to 40% with intelligent cost analysis, automated recommendations, and
              strategic optimization insights.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Link href="/chat">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark px-8 shadow-lg font-medium"
                  >
                    Continue Optimizing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 bg-optima-gray/50 border-optima-cream/30 text-optima-cream hover:bg-optima-sage/20 backdrop-blur-sm"
                >
                  View Analytics
                </Button>
              </>
            ) : (
              <>
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark px-8 shadow-lg font-medium"
                  >
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 bg-optima-gray/50 border-optima-cream/30 text-optima-cream hover:bg-optima-sage/20 backdrop-blur-sm"
                  >
                    Try Demo
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          {(user
            ? // User-specific stats
              [
                { icon: MessageCircle, value: "12", label: "Active Chats" },
                { icon: TrendingDown, value: "$24.5K", label: "Savings Found" },
                { icon: BarChart3, value: "87%", label: "Efficiency Score" },
                { icon: Clock, value: "24/7", label: "AI Monitoring" },
              ]
            : // General stats for non-authenticated users
              [
                { icon: DollarSign, value: "$2.4M", label: "Average Savings" },
                { icon: TrendingDown, value: "40%", label: "Cost Reduction" },
                { icon: Users, value: "500+", label: "Enterprise Clients" },
                { icon: Clock, value: "24/7", label: "AI Monitoring" },
              ]
          ).map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center border-optima-sage/30 bg-optima-gray/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-optima-gray/90 hover:border-optima-cream/30"
            >
              <stat.icon className="w-8 h-8 text-optima-sage mx-auto mb-3" />
              <div className="text-2xl font-bold text-optima-cream mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-optima-cream/70">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Chat Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-6 animate-in fade-in slide-in-from-left duration-1000 delay-400">
            <div>
              <h3 className="text-lg font-semibold text-optima-cream mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Card
                    key={index}
                    className="p-4 cursor-pointer border-optima-sage/30 bg-optima-gray/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group hover:bg-optima-gray/90 hover:border-optima-cream/30"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-optima-sage/30 to-optima-cream/30 rounded-lg flex items-center justify-center group-hover:from-optima-sage/50 group-hover:to-optima-cream/50 transition-colors shadow-sm">
                        <action.icon className="w-5 h-5 text-optima-cream" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-optima-cream mb-1">
                          {action.label}
                        </h4>
                        <p className="text-sm text-optima-cream/70">
                          {action.description}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-optima-cream/50 group-hover:text-optima-sage transition-colors" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="p-6 border-optima-cream/30  from-optima-sage/20 to-optima-cream/20 border-optima-cream/40 backdrop-blur-sm">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-optima-cream" />
                <h4 className="font-semibold text-optima-cream">
                  Enterprise Security
                </h4>
              </div>
              <p className="text-sm text-optima-cream/80 mb-4">
                Your data is protected with enterprise-grade security and
                compliance standards.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-optima-cream/30 text-optima-cream hover:bg-optima-sage/20 bg-optima-gray/50 backdrop-blur-sm"
              >
                Learn More
              </Button>
            </Card>
          </div>

          {/* Chat Preview */}
          <div className="lg:col-span-2 animate-in fade-in slide-in-from-right duration-1000 delay-600">
            <Card className="h-[600px] flex flex-col border-optima-sage/30 bg-optima-gray/90 backdrop-blur-sm shadow-2xl">
              {/* Chat Header */}
              <div className="p-4 border-b border-optima-sage/30 bg-gradient-to-r from-optima-sage/20 to-optima-cream/20 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-optima-sage to-optima-cream rounded-full flex items-center justify-center shadow-lg">
                      <MessageCircle className="w-5 h-5 text-optima-dark" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-optima-cream">
                        Optima AI Advisor
                      </h3>
                      <p className="text-sm text-optima-cream/70">
                        Ready to optimize your costs
                      </p>
                    </div>
                  </div>
                  <Link href="/chat">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark shadow-lg font-medium"
                    >
                      Open Full Chat
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Messages Preview */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isUser ? "justify-end" : "justify-start"
                    } animate-in fade-in slide-in-from-bottom-2 duration-500`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        message.isUser
                          ? "bg-gradient-to-r from-optima-sage to-optima-cream text-optima-dark shadow-lg"
                          : "bg-optima-dark/80 text-optima-cream border border-optima-sage/30 backdrop-blur-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message.isUser
                            ? "text-optima-dark/80"
                            : "text-optima-cream/60"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="bg-optima-dark/80 text-optima-cream border border-optima-sage/30 p-4 rounded-2xl backdrop-blur-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-optima-cream/60 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Preview */}
              <div className="p-4 border-t border-optima-sage/30 bg-optima-sage/10 backdrop-blur-sm">
                <div className="flex space-x-3">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about cost optimization strategies..."
                    className="flex-1 border-optima-sage/30 focus:border-optima-cream/50 focus:ring-optima-sage/30 bg-optima-gray/80 text-optima-cream placeholder:text-optima-cream/50 backdrop-blur-sm"
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark transition-all duration-200 shadow-lg font-medium"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-optima-cream/60 mt-2 text-center">
                  Try the full chat experience with advanced features
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-800">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-optima-cream mb-4">
              Why Choose Optima AI?
            </h2>
            <p className="text-lg text-optima-cream/80 max-w-2xl mx-auto">
              Advanced AI algorithms combined with enterprise expertise to
              deliver unmatched cost optimization results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: "Real-time Analytics",
                description:
                  "Monitor costs across all departments and services with live dashboards and intelligent alerts.",
              },
              {
                icon: Zap,
                title: "Automated Optimization",
                description:
                  "AI-powered recommendations that automatically identify and implement cost-saving opportunities.",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description:
                  "Bank-level security with SOC 2 compliance and end-to-end encryption for all your data.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-8 text-center border-optima-sage/30 bg-optima-gray/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group hover:bg-optima-gray/90 hover:border-optima-cream/30"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-optima-sage/30 to-optima-cream/30 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-optima-sage/50 group-hover:to-optima-cream/50 transition-colors shadow-lg">
                  <feature.icon className="w-8 h-8 text-optima-cream" />
                </div>
                <h3 className="text-xl font-semibold text-optima-cream mb-4">
                  {feature.title}
                </h3>
                <p className="text-optima-cream/80 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
