import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, DollarSign, Target } from "lucide-react";
import { OptimaResponse } from "@/hooks/use-chat";

interface CostAnalysisCardProps {
  data: any; // Using any for flexibility with API response structure
}

export function CostAnalysisCard({ data }: CostAnalysisCardProps) {
  // Only render if we have actual data from the AI agent
  if (!data || Object.keys(data).length === 0) {
    return null; // Don't render anything if no data
  }

  // Handle different data structures
  const summary = data.summary;
  const departments = data.departments || [];
  const recommendations = data.recommendations || [];
  const metrics = data.current_metrics || {};

  return (
    <div className="space-y-4">
      {/* Summary Card - only show if we have summary */}
      {summary && (
        <Card className="border-optima-sage/20 bg-optima-dark/50">
          <CardHeader>
            <CardTitle className="text-optima-cream flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Analysis Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-optima-cream/80">{summary}</p>
          </CardContent>
        </Card>
      )}

      {/* Metrics Card - only show if we have metrics */}
      {Object.keys(metrics).length > 0 && (
        <Card className="border-optima-sage/20 bg-optima-dark/50">
          <CardHeader>
            <CardTitle className="text-optima-cream">Key Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.total_monthly_spend && (
                <div className="text-center">
                  <div className="text-2xl font-bold text-optima-sage">
                    ₹{metrics.total_monthly_spend.toLocaleString()}
                  </div>
                  <div className="text-sm text-optima-cream/60">
                    Monthly Spend
                  </div>
                </div>
              )}

              {metrics.growth_rate !== undefined && (
                <div className="text-center">
                  <div className="text-2xl font-bold text-optima-sage flex items-center justify-center gap-1">
                    {metrics.growth_rate > 0 ? (
                      <TrendingUp className="w-5 h-5 text-red-400" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-green-400" />
                    )}
                    {metrics.growth_rate}%
                  </div>
                  <div className="text-sm text-optima-cream/60">
                    Growth Rate
                  </div>
                </div>
              )}

              {metrics.efficiency_score && (
                <div className="text-center">
                  <div className="text-2xl font-bold text-optima-sage">
                    {metrics.efficiency_score}/100
                  </div>
                  <div className="text-sm text-optima-cream/60">
                    Efficiency Score
                  </div>
                </div>
              )}

              {metrics.top_cost_driver && (
                <div className="text-center">
                  <div className="text-lg font-bold text-optima-sage">
                    {metrics.top_cost_driver}
                  </div>
                  <div className="text-sm text-optima-cream/60">
                    Top Cost Driver
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Departments Breakdown - only show if we have departments */}
      {departments.length > 0 && (
        <Card className="border-optima-sage/20 bg-optima-dark/50">
          <CardHeader>
            <CardTitle className="text-optima-cream">Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departments.map((dept: any, index: number) => (
                <div
                  key={index}
                  className="border border-optima-gray/30 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-optima-cream">
                      {dept.name}
                    </h4>
                    {dept.monthly_spend && (
                      <Badge
                        variant="outline"
                        className="border-optima-sage text-optima-sage"
                      >
                        ₹{dept.monthly_spend.toLocaleString()}/month
                      </Badge>
                    )}
                  </div>

                  {dept.optimization_potential && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-optima-cream/80">
                          Optimization Potential
                        </span>
                        <span className="text-optima-sage">
                          {dept.optimization_potential}%
                        </span>
                      </div>
                      <Progress
                        value={dept.optimization_potential}
                        className="h-2"
                      />
                    </div>
                  )}

                  {dept.primary_models && dept.primary_models.length > 0 && (
                    <div className="mt-3">
                      <div className="text-sm text-optima-cream/60 mb-2">
                        Tools/Models:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {dept.primary_models.map(
                          (model: string, modelIndex: number) => (
                            <Badge
                              key={modelIndex}
                              variant="secondary"
                              className="text-xs"
                            >
                              {model}
                            </Badge>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations - only show if we have recommendations */}
      {recommendations.length > 0 && (
        <Card className="border-optima-sage/20 bg-optima-dark/50">
          <CardHeader>
            <CardTitle className="text-optima-cream flex items-center gap-2">
              <Target className="w-5 h-5" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec: any, index: number) => (
                <div
                  key={index}
                  className="border border-optima-gray/30 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-optima-cream">
                      {rec.title}
                    </h4>
                    <div className="flex gap-2">
                      {rec.impact && (
                        <Badge
                          variant={
                            rec.impact === "high" ? "default" : "secondary"
                          }
                          className={
                            rec.impact === "high"
                              ? "bg-optima-sage text-optima-dark"
                              : ""
                          }
                        >
                          {rec.impact} impact
                        </Badge>
                      )}
                      {rec.estimated_savings && (
                        <Badge
                          variant="outline"
                          className="border-optima-sage text-optima-sage"
                        >
                          ₹{rec.estimated_savings.toLocaleString()}/month
                          savings
                        </Badge>
                      )}
                    </div>
                  </div>

                  {rec.description && (
                    <p className="text-optima-cream/80 text-sm mb-3">
                      {rec.description}
                    </p>
                  )}

                  <div className="flex justify-between items-center text-xs">
                    {rec.department && (
                      <span className="text-optima-cream/60">
                        Target:{" "}
                        <span className="text-optima-sage">
                          {rec.department}
                        </span>
                      </span>
                    )}
                    {rec.implementation_effort && (
                      <span className="text-optima-cream/60">
                        Effort:{" "}
                        <span className="text-optima-sage capitalize">
                          {rec.implementation_effort}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Follow-up Suggestions - only show if they exist */}
      {data.follow_up_suggestions && data.follow_up_suggestions.length > 0 && (
        <Card className="border-optima-sage/20 bg-optima-dark/50">
          <CardHeader>
            <CardTitle className="text-optima-cream text-lg">
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.follow_up_suggestions.map(
                (suggestion: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-optima-sage rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-optima-cream/80 text-sm">{suggestion}</p>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
