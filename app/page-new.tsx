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

// Mock user dashboard data (in real app, this would come from API)
interface DashboardData {
  totalSavings: number;
  monthlyCost: number;
  efficiencyScore: number;
  optimizationOpportunities: number;
  recentActivity: Array<{
    action: string;
    savings: number;
    date: string;
  }>;
  topDepartments: Array<{
    name: string;
    spend: number;
    trend: "up" | "down" | "stable";
  }>;
}

const getDashboardData = (userEmail: string): DashboardData => ({
  totalSavings: 24750,
  monthlyCost: 18500,
  efficiencyScore: 78,
  optimizationOpportunities: 12,
  recentActivity: [
    { action: "Optimized Nova Pro usage", savings: 850, date: "2 hours ago" },
    {
      action: "Reduced idle compute instances",
      savings: 1200,
      date: "1 day ago",
    },
    {
      action: "Switched to cost-effective models",
      savings: 650,
      date: "3 days ago",
    },
  ],
  topDepartments: [
    { name: "Engineering", spend: 8500, trend: "down" },
    { name: "Product", spend: 6200, trend: "up" },
    { name: "Data Science", spend: 3800, trend: "stable" },
  ],
});

export default function HomePage() {
  const { user, logout, loading } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    if (user && user.email) {
      setDashboardData(getDashboardData(user.email));
    }
  }, [user]);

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
                Last updated: {currentTime} • Your cost optimization dashboard
                is ready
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

          {dashboardData && (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="bg-optima-gray/50 border-optima-sage/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-optima-cream flex items-center gap-2 text-sm font-medium">
                      <DollarSign className="w-4 h-4 text-optima-sage" />
                      Total Savings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-optima-sage">
                      ${dashboardData.totalSavings.toLocaleString()}
                    </div>
                    <p className="text-xs text-optima-cream/60 mt-1">
                      This quarter
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-optima-gray/50 border-optima-sage/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-optima-cream flex items-center gap-2 text-sm font-medium">
                      <BarChart3 className="w-4 h-4 text-optima-sage" />
                      Monthly Cost
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-optima-sage">
                      ${dashboardData.monthlyCost.toLocaleString()}
                    </div>
                    <p className="text-xs text-optima-cream/60 mt-1">
                      Current month
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-optima-gray/50 border-optima-sage/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-optima-cream flex items-center gap-2 text-sm font-medium">
                      <Target className="w-4 h-4 text-optima-sage" />
                      Efficiency Score
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-optima-sage">
                      {dashboardData.efficiencyScore}/100
                    </div>
                    <p className="text-xs text-optima-cream/60 mt-1">
                      Above average
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-optima-gray/50 border-optima-sage/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-optima-cream flex items-center gap-2 text-sm font-medium">
                      <Sparkles className="w-4 h-4 text-optima-sage" />
                      Opportunities
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-optima-sage">
                      {dashboardData.optimizationOpportunities}
                    </div>
                    <p className="text-xs text-optima-cream/60 mt-1">
                      Available
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2">
                  <Card className="bg-optima-gray/50 border-optima-sage/20">
                    <CardHeader>
                      <CardTitle className="text-optima-cream flex items-center gap-2">
                        <Clock className="w-5 h-5 text-optima-sage" />
                        Recent Optimizations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {dashboardData.recentActivity.map((activity, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-3 bg-optima-dark/30 rounded-lg"
                        >
                          <div>
                            <p className="text-optima-cream font-medium">
                              {activity.action}
                            </p>
                            <p className="text-optima-cream/60 text-sm">
                              {activity.date}
                            </p>
                          </div>
                          <Badge className="bg-optima-sage/20 text-optima-sage border-optima-sage/30">
                            +${activity.savings}
                          </Badge>
                        </div>
                      ))}

                      <div className="pt-4 border-t border-optima-sage/20">
                        <Link href="/chat">
                          <Button className="w-full bg-optima-sage hover:bg-optima-sage/90 text-optima-dark">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Chat with Optima for More Insights
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Top Departments */}
                <div>
                  <Card className="bg-optima-gray/50 border-optima-sage/20">
                    <CardHeader>
                      <CardTitle className="text-optima-cream flex items-center gap-2">
                        <Users className="w-5 h-5 text-optima-sage" />
                        Top Departments
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {dashboardData.topDepartments.map((dept, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center"
                        >
                          <div>
                            <p className="text-optima-cream font-medium">
                              {dept.name}
                            </p>
                            <p className="text-optima-cream/60 text-sm">
                              ${dept.spend.toLocaleString()}/month
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {dept.trend === "down" && (
                              <TrendingDown className="w-4 h-4 text-green-400" />
                            )}
                            {dept.trend === "up" && (
                              <TrendingDown className="w-4 h-4 text-red-400 rotate-180" />
                            )}
                            {dept.trend === "stable" && (
                              <div className="w-4 h-4 bg-optima-sage/50 rounded-full" />
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card className="bg-optima-gray/50 border-optima-sage/20 mt-6">
                    <CardHeader>
                      <CardTitle className="text-optima-cream text-lg">
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Link href="/chat">
                        <Button
                          variant="outline"
                          className="w-full justify-start border-optima-sage/30 text-optima-cream hover:bg-optima-sage/10"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Start Analysis Chat
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        className="w-full justify-start border-optima-sage/30 text-optima-cream hover:bg-optima-sage/10"
                      >
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start border-optima-sage/30 text-optima-cream hover:bg-optima-sage/10"
                      >
                        <Target className="w-4 h-4 mr-2" />
                        View Recommendations
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
