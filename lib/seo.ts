// SEO Configuration for structured data
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Optima AI Cost Optimization Advisor",
  description:
    "Intelligent AI-powered cost optimization platform for enterprise cloud and AI infrastructure management",
  url: "https://optima-ai-advisor.vercel.app",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  author: {
    "@type": "Organization",
    name: "Optima AI",
    url: "https://optima-ai-advisor.vercel.app",
  },
  featureList: [
    "Real-time cost analysis",
    "AI model optimization recommendations",
    "Department-wise cost breakdowns",
    "Automated savings strategies",
    "Enterprise-grade security",
    "Compliance audit trails",
  ],
  screenshot: "https://optima-ai-advisor.vercel.app/screenshot.jpg",
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Optima AI",
  description: "AI-powered enterprise cost optimization solutions",
  url: "https://optima-ai-advisor.vercel.app",
  logo: "https://optima-ai-advisor.vercel.app/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "support@optima-ai.com",
  },
  sameAs: [
    "https://twitter.com/optima_ai",
    "https://linkedin.com/company/optima-ai",
  ],
};
