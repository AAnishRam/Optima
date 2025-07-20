"use client";

import { useAuth } from "@/hooks/use-auth";
import ProtectedRoute from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  MessageSquare,
  TrendingDown,
  DollarSign,
  BarChart3,
  Zap,
  Sparkles,
  ArrowRight,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  const quickActions = [
    {
      icon: MessageSquare,
      label: "Start New Chat",
      description: "Chat with Optima AI Advisor",
      href: "/chat",
      color: "from-optima-sage to-optima-cream",
    },
    {
      icon: TrendingDown,
      label: "Analyze Cloud Costs",
      description: "Review your cloud infrastructure spending",
      href: "/chat",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: DollarSign,
      label: "License Optimization",
      description: "Optimize software license usage",
      href: "/chat",
      color: "from-green-500 to-green-600",
    },
    {
      icon: BarChart3,
      label: "Cost Forecasting",
      description: "Predict future spending patterns",
      href: "/chat",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <ProtectedRoute>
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
                  Dashboard
                </Badge>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-optima-cream/60 hidden sm:inline">
                  Welcome back, {user?.displayName || "User"}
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
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-optima-cream mb-4">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-optima-sage to-optima-cream bg-clip-text text-transparent">
                Optima AI
              </span>
            </h1>
            <p className="text-xl text-optima-cream/80 max-w-2xl mx-auto">
              Your intelligent FinOps advisor is ready to help you optimize
              costs, analyze spending, and improve efficiency.
            </p>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <Link key={index} href={action.href}>
                  <Card className="group bg-optima-dark/95 border-optima-sage/20 backdrop-blur-xl shadow-optima hover:shadow-optima-lg transition-all duration-300 hover:-translate-y-1 hover:border-optima-sage/40">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-optima-cream group-hover:text-optima-cream/90 transition-colors">
                            {action.label}
                          </h3>
                          <p className="text-sm text-optima-cream/60 mt-1">
                            {action.description}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-optima-sage group-hover:text-optima-cream group-hover:translate-x-1 transition-all" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-optima-dark/95 border-optima-sage/20 backdrop-blur-xl shadow-optima">
              <CardHeader className="pb-2">
                <CardTitle className="text-optima-cream text-sm font-medium">
                  Total Conversations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-optima-cream">12</div>
                <p className="text-xs text-optima-cream/60 mt-1">
                  <span className="text-green-400">+3</span> this week
                </p>
              </CardContent>
            </Card>

            <Card className="bg-optima-dark/95 border-optima-sage/20 backdrop-blur-xl shadow-optima">
              <CardHeader className="pb-2">
                <CardTitle className="text-optima-cream text-sm font-medium">
                  Cost Savings Identified
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-optima-cream">
                  $24,500
                </div>
                <p className="text-xs text-optima-cream/60 mt-1">
                  <span className="text-green-400">+$5,200</span> this month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-optima-dark/95 border-optima-sage/20 backdrop-blur-xl shadow-optima">
              <CardHeader className="pb-2">
                <CardTitle className="text-optima-cream text-sm font-medium">
                  Optimization Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-optima-cream">87%</div>
                <p className="text-xs text-optima-cream/60 mt-1">
                  <span className="text-green-400">+12%</span> improvement
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Link href="/chat">
              <Button
                size="lg"
                className="bg-gradient-to-r from-optima-sage to-optima-cream hover:from-optima-sage/90 hover:to-optima-cream/90 text-optima-dark px-8 shadow-lg font-medium"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Start Optimizing Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
