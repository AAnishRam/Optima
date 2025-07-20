"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  MessageCircle,
  TrendingDown,
  DollarSign,
  BarChart3,
  Zap,
  ArrowRight,
  Users,
  Shield,
  Clock,
  Target,
  Sparkles,
  Bot,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const { user, logout, loading } = useAuth();
  const [currentTime, setCurrentTime] = useState("");

  // Remove dashboard data generation - only show actual user data if available

  useEffect(() => {
    const now = new Date();
    const timeString = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    setCurrentTime(timeString);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-optima-sage mx-auto mb-4"></div>
          <p className="text-optima-cream/70">Loading...</p>
        </div>
      </div>
    );
  }

  // Landing page for non-authenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-6">
                <Bot className="w-16 h-16 text-optima-sage mr-4" />
                <h1 className="text-6xl font-bold text-optima-cream">Optima</h1>
              </div>
              <h2 className="text-3xl font-bold text-optima-cream mb-6">
                AI Cost Optimization Advisor
              </h2>
              <p className="text-xl text-optima-cream/80 max-w-3xl mx-auto leading-relaxed">
                Empower your organization to maximize cloud and AI investments
                through intelligent cost analysis, optimization recommendations,
                and automated savings strategies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="text-center mb-16">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="bg-optima-sage hover:bg-optima-sage/90 text-optima-dark font-semibold px-8 py-3 text-lg"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/signin">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-optima-cream text-optima-cream hover:bg-optima-cream/10 font-semibold px-8 py-3 text-lg"
                  >
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: DollarSign,
                  title: "Cost Analysis",
                  description:
                    "Real-time monitoring and analysis of cloud and AI resource spending with transparent reporting.",
                },
                {
                  icon: Target,
                  title: "Smart Optimization",
                  description:
                    "AI-powered recommendations for optimal model selection and resource configuration.",
                },
                {
                  icon: BarChart3,
                  title: "Scenario Simulation",
                  description:
                    "Simulate savings scenarios and get data-driven insights for decision making.",
                },
                {
                  icon: Zap,
                  title: "Automation Ready",
                  description:
                    "One-click implementation of cost optimizations with CI/CD pipeline integration.",
                },
                {
                  icon: Shield,
                  title: "Enterprise Security",
                  description:
                    "Full audit trails and compliance with flexible deployment options.",
                },
                {
                  icon: Users,
                  title: "Team Collaboration",
                  description:
                    "Department-wise breakdowns and collaborative cost optimization workflows.",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className="bg-optima-gray/50 border-optima-sage/20 hover:border-optima-sage/40 transition-colors"
                >
                  <CardHeader>
                    <feature.icon className="w-12 h-12 text-optima-sage mb-4" />
                    <CardTitle className="text-optima-cream text-xl">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-optima-cream/70">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Benefits Section */}
            <div className="text-center">
              <h3 className="text-3xl font-bold text-optima-cream mb-8">
                Transform Cost Data into Actionable Intelligence
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-optima-sage mb-2">
                    20-30%
                  </div>
                  <div className="text-optima-cream/80">
                    Average Cost Reduction
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-optima-sage mb-2">
                    &lt; 5 min
                  </div>
                  <div className="text-optima-cream/80">Setup Time</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-optima-sage mb-2">
                    24/7
                  </div>
                  <div className="text-optima-cream/80">Cost Monitoring</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard for authenticated users
  return (
    <div className="min-h-screen bg-gradient-to-br from-optima-dark via-optima-gray to-optima-dark">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-optima-cream mb-2">
                Welcome back, {user.displayName || "there"}!
              </h1>
              <p className="text-optima-cream/70">
                Last updated: {currentTime} • Ready to optimize your costs
              </p>
            </div>
            <Button
              onClick={logout}
              variant="outline"
              className="border-optima-sage/30 text-optima-cream hover:bg-optima-sage/10"
            >
              Sign Out
            </Button>
          </div>

          {/* Main Action Card */}
          <Card className="bg-optima-gray/50 border-optima-sage/20 mb-8">
            <CardContent className="p-8">
              <div className="text-center">
                <Bot className="w-16 h-16 text-optima-sage mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-optima-cream mb-4">
                  Start Your Cost Optimization Journey
                </h2>
                <p className="text-optima-cream/70 mb-6 max-w-2xl mx-auto">
                  Chat with Optima to analyze your costs, get personalized
                  recommendations, and discover optimization opportunities
                  tailored to your needs.
                </p>
                <Link href="/chat">
                  <Button className="bg-optima-sage hover:bg-optima-sage/90 text-optima-dark px-8 py-3 text-lg">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Start Chat Analysis
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: DollarSign,
                title: "Real-Time Analysis",
                description:
                  "Get instant cost breakdowns and spending insights based on your actual data.",
              },
              {
                icon: Target,
                title: "Personalized Recommendations",
                description:
                  "Receive AI-powered optimization suggestions tailored to your specific needs.",
              },
              {
                icon: BarChart3,
                title: "Smart Insights",
                description:
                  "Discover patterns and opportunities in your cloud and AI spending.",
              },
              {
                icon: Zap,
                title: "Quick Implementation",
                description:
                  "Get actionable steps you can implement immediately to save costs.",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description:
                  "Your data is processed securely with enterprise-grade privacy protection.",
              },
              {
                icon: Users,
                title: "Department-Wise",
                description:
                  "Understand spending patterns across different teams and projects.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-optima-gray/50 border-optima-sage/20 hover:border-optima-sage/40 transition-colors"
              >
                <CardHeader>
                  <feature.icon className="w-8 h-8 text-optima-sage mb-2" />
                  <CardTitle className="text-optima-cream text-lg">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-optima-cream/70 text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Card className="bg-gradient-to-r from-optima-sage/10 to-optima-cream/10 border-optima-sage/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-optima-cream mb-4">
                  Ready to Optimize Your Costs?
                </h3>
                <p className="text-optima-cream/70 mb-6">
                  Start a conversation with Optima to discover your cost
                  optimization opportunities.
                </p>
                <Link href="/chat">
                  <Button
                    size="lg"
                    className="bg-optima-sage hover:bg-optima-sage/90 text-optima-dark"
                  >
                    Get Started Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
