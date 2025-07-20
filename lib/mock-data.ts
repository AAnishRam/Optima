// Mock data for development and testing
export const mockOptimaResponse = {
  response_type: "cost_analysis" as const,
  message:
    "Here's your current cost analysis. I can see several optimization opportunities across your departments.",
  data: {
    summary:
      "Your organization is currently spending $18,500 monthly on AI and cloud services. I've identified 12 optimization opportunities that could save you up to 25% on costs.",
    departments: [
      {
        name: "Engineering",
        monthly_spend: 8500,
        primary_models: ["Nova Pro", "Claude", "GPT-4"],
        optimization_potential: 30,
      },
      {
        name: "Product",
        monthly_spend: 6200,
        primary_models: ["Nova Lite", "Claude"],
        optimization_potential: 20,
      },
      {
        name: "Data Science",
        monthly_spend: 3800,
        primary_models: ["Nova Pro", "Mistral"],
        optimization_potential: 40,
      },
    ],
    recommendations: [
      {
        title: "Switch routine tasks to Nova Lite",
        description:
          "Move 60% of simple inference tasks from Nova Pro to Nova Lite to reduce costs without impacting quality.",
        impact: "high" as const,
        estimated_savings: 1200,
        implementation_effort: "easy" as const,
        department: "Engineering",
      },
      {
        title: "Implement batch processing",
        description:
          "Group similar requests to reduce API calls and leverage bulk processing discounts.",
        impact: "medium" as const,
        estimated_savings: 800,
        implementation_effort: "moderate" as const,
        department: "Product",
      },
      {
        title: "Optimize model selection",
        description:
          "Use cost-effective models for data preprocessing and reserve premium models for complex analysis.",
        impact: "high" as const,
        estimated_savings: 1500,
        implementation_effort: "moderate" as const,
        department: "Data Science",
      },
    ],
    current_metrics: {
      total_monthly_spend: 18500,
      growth_rate: 12,
      top_cost_driver: "Engineering",
      efficiency_score: 78,
    },
  },
  follow_up_suggestions: [
    "Would you like me to simulate the savings from switching to Nova Lite?",
    "Shall I create a detailed implementation plan for these optimizations?",
    "Would you like to see a breakdown of costs by specific use cases?",
  ],
  timestamp: new Date().toISOString(),
};

export const mockDepartmentBreakdown = {
  response_type: "department_breakdown" as const,
  message:
    "Here's a detailed breakdown of spending by department. Engineering is your highest spender but also has the most optimization potential.",
  data: {
    summary:
      "Department analysis shows Engineering leads spending at $8,500/month, followed by Product at $6,200/month. All departments show significant optimization opportunities.",
    departments: [
      {
        name: "Engineering",
        monthly_spend: 8500,
        primary_models: ["Nova Pro", "Claude Sonnet", "GPT-4 Turbo"],
        optimization_potential: 30,
      },
      {
        name: "Product",
        monthly_spend: 6200,
        primary_models: ["Nova Lite", "Claude Haiku"],
        optimization_potential: 20,
      },
      {
        name: "Data Science",
        monthly_spend: 3800,
        primary_models: ["Nova Pro", "Mistral Large"],
        optimization_potential: 40,
      },
      {
        name: "Marketing",
        monthly_spend: 2400,
        primary_models: ["Nova Lite", "Claude Haiku"],
        optimization_potential: 15,
      },
    ],
    recommendations: [
      {
        title: "Engineering Cost Reduction",
        description:
          "Migrate development and testing workloads to Nova Lite, reserve Nova Pro for production.",
        impact: "high" as const,
        estimated_savings: 2100,
        implementation_effort: "moderate" as const,
        department: "Engineering",
      },
      {
        title: "Data Science Optimization",
        description:
          "Implement tiered model usage - use Nova Lite for data prep, Nova Pro for complex analysis.",
        impact: "high" as const,
        estimated_savings: 1520,
        implementation_effort: "moderate" as const,
        department: "Data Science",
      },
    ],
    current_metrics: {
      total_monthly_spend: 20900,
      growth_rate: 8,
      top_cost_driver: "Engineering",
      efficiency_score: 72,
    },
  },
  follow_up_suggestions: [
    "Would you like specific recommendations for the Engineering department?",
    "Shall I analyze the ROI potential for each department?",
    "Would you like to see usage patterns by time of day?",
  ],
  timestamp: new Date().toISOString(),
};
