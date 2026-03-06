// AI Chatbot Training Data - MarketMind Knowledge Base

export interface TrainingExample {
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export const trainingData: TrainingExample[] = [
  // Sales Trends & Analytics
  {
    question: "How do I analyze sales trends?",
    answer: "To analyze sales trends effectively, focus on: 1) Track revenue over time periods (daily, weekly, monthly), 2) Compare year-over-year growth, 3) Identify seasonal patterns, 4) Monitor conversion rates, 5) Analyze customer acquisition costs. Use the Analytics dashboard to visualize these metrics with interactive charts.",
    category: "sales",
    keywords: ["sales", "trends", "analyze", "analytics", "revenue", "growth"]
  },
  {
    question: "What are key sales metrics to track?",
    answer: "Essential sales metrics include: Revenue (total and by product), Conversion Rate (visitors to customers), Average Order Value (AOV), Customer Lifetime Value (CLV), Customer Acquisition Cost (CAC), Sales Growth Rate, and Churn Rate. Focus on metrics that align with your business goals.",
    category: "sales",
    keywords: ["metrics", "kpi", "sales", "track", "measure", "performance"]
  },
  {
    question: "How to improve sales performance?",
    answer: "Improve sales performance by: 1) Understanding your target audience better, 2) Optimizing your sales funnel, 3) Personalizing customer experiences, 4) Training your sales team, 5) Using data-driven insights, 6) Implementing follow-up strategies, 7) Offering competitive pricing and promotions.",
    category: "sales",
    keywords: ["improve", "performance", "sales", "increase", "boost", "optimize"]
  },

  // Marketing Strategies
  {
    question: "What are effective marketing strategies?",
    answer: "Effective marketing strategies include: 1) Content Marketing (blogs, videos, podcasts), 2) Social Media Marketing (engagement-focused campaigns), 3) Email Marketing (personalized nurture sequences), 4) SEO & SEM (organic and paid search), 5) Influencer Partnerships, 6) Retargeting Campaigns, 7) Customer Referral Programs. Choose strategies based on your target audience behavior.",
    category: "marketing",
    keywords: ["marketing", "strategy", "strategies", "campaign", "effective", "best"]
  },
  {
    question: "How to create a marketing campaign?",
    answer: "Create a successful marketing campaign: 1) Define clear objectives (awareness, leads, sales), 2) Identify target audience segments, 3) Craft compelling messaging and creative, 4) Choose appropriate channels (social, email, ads), 5) Set budget and timeline, 6) Launch and monitor performance, 7) Optimize based on real-time data. Use our Campaign Recommendations tool for AI-powered suggestions.",
    category: "marketing",
    keywords: ["campaign", "create", "marketing", "plan", "launch", "strategy"]
  },
  {
    question: "What is the best social media platform for marketing?",
    answer: "The best platform depends on your audience: Instagram & TikTok (Gen Z, visual brands), LinkedIn (B2B, professionals), Facebook (broad demographics, community), Twitter/X (real-time engagement, tech), Pinterest (lifestyle, DIY, fashion), YouTube (long-form content, tutorials). Analyze where your target customers spend time and focus there.",
    category: "marketing",
    keywords: ["social media", "platform", "best", "facebook", "instagram", "linkedin", "tiktok"]
  },

  // Customer Insights & Behavior
  {
    question: "How to understand customer behavior?",
    answer: "Understand customer behavior through: 1) Analytics tracking (website behavior, purchase patterns), 2) Customer surveys and feedback, 3) Social listening and sentiment analysis, 4) Purchase history analysis, 5) Customer segmentation, 6) A/B testing different approaches. Our Sentiment Analysis tool can help analyze customer feedback automatically.",
    category: "customer",
    keywords: ["customer", "behavior", "understand", "insights", "patterns", "analysis"]
  },
  {
    question: "What is customer segmentation?",
    answer: "Customer segmentation divides your audience into groups based on: Demographics (age, location, income), Psychographics (interests, values, lifestyle), Behavior (purchase history, engagement), and Needs (problems they want to solve). This enables targeted marketing with personalized messages that resonate with each segment.",
    category: "customer",
    keywords: ["segmentation", "customer", "audience", "targeting", "groups", "personas"]
  },
  {
    question: "How to improve customer retention?",
    answer: "Improve customer retention by: 1) Delivering exceptional customer service, 2) Creating loyalty programs and rewards, 3) Personalizing communications, 4) Regularly engaging through email/social, 5) Gathering and acting on feedback, 6) Offering exclusive benefits, 7) Building a community around your brand. Retained customers have higher lifetime value.",
    category: "customer",
    keywords: ["retention", "customer", "loyalty", "keep", "retain", "churn"]
  },

  // Ad Creation & Content
  {
    question: "How to write effective ad copy?",
    answer: "Write effective ad copy by: 1) Start with a compelling headline that grabs attention, 2) Focus on benefits over features, 3) Use emotional triggers and storytelling, 4) Include clear call-to-action (CTA), 5) Create urgency or scarcity, 6) Keep it concise and scannable, 7) Test different variations. Use our Ad Generator for AI-powered ad copy suggestions.",
    category: "advertising",
    keywords: ["ad", "copy", "write", "creative", "advertising", "content"]
  },
  {
    question: "What makes a good advertisement?",
    answer: "Good advertisements have: 1) Clear value proposition, 2) Attention-grabbing visuals or headlines, 3) Emotional resonance with target audience, 4) Strong call-to-action, 5) Consistent branding, 6) Relevance to the viewer, 7) Memorability. The best ads tell a story and solve a problem.",
    category: "advertising",
    keywords: ["advertisement", "good", "effective", "ad", "successful", "quality"]
  },

  // Email Marketing
  {
    question: "How to improve email open rates?",
    answer: "Improve email open rates by: 1) Writing compelling subject lines (curiosity, urgency, personalization), 2) Optimizing send times for your audience, 3) Personalizing sender name and email, 4) Segmenting your email list, 5) Cleaning inactive subscribers, 6) A/B testing subject lines, 7) Avoiding spam triggers. Aim for subject lines under 50 characters.",
    category: "email",
    keywords: ["email", "open rate", "subject line", "improve", "engagement"]
  },
  {
    question: "What is email marketing best practice?",
    answer: "Email marketing best practices: 1) Get permission (double opt-in), 2) Segment your audience, 3) Personalize content and subject lines, 4) Mobile-optimize all emails, 5) Include clear CTAs, 6) Test before sending, 7) Monitor metrics (open, click, conversion rates), 8) Maintain consistent sending schedule, 9) Provide value in every email.",
    category: "email",
    keywords: ["email marketing", "best practice", "tips", "guide", "strategy"]
  },

  // ROI & Budget
  {
    question: "How to calculate marketing ROI?",
    answer: "Calculate marketing ROI using: ROI = (Revenue from Marketing - Marketing Costs) / Marketing Costs × 100%. For example, if you spent $1,000 and generated $5,000 in revenue, ROI = ($5,000 - $1,000) / $1,000 × 100% = 400%. Track ROI by channel to identify most effective marketing investments.",
    category: "analytics",
    keywords: ["roi", "return on investment", "calculate", "marketing", "budget", "cost"]
  },
  {
    question: "How to allocate marketing budget?",
    answer: "Allocate marketing budget effectively: 1) Analyze past performance by channel, 2) Follow the 70-20-10 rule (70% proven channels, 20% emerging, 10% experimental), 3) Consider customer acquisition costs, 4) Align with business goals, 5) Reserve budget for testing, 6) Adjust based on seasonal trends, 7) Monitor and reallocate monthly based on ROI.",
    category: "marketing",
    keywords: ["budget", "allocate", "marketing", "spend", "investment", "distribution"]
  },

  // Conversion Optimization
  {
    question: "How to increase conversion rates?",
    answer: "Increase conversion rates by: 1) Improving website speed and mobile experience, 2) Clarifying value propositions, 3) Simplifying checkout/signup processes, 4) Adding social proof (reviews, testimonials), 5) Creating urgency with limited offers, 6) A/B testing CTAs and layouts, 7) Reducing form fields, 8) Offering guarantees or free trials.",
    category: "optimization",
    keywords: ["conversion", "increase", "optimize", "rate", "improve", "cro"]
  },
  {
    question: "What is A/B testing?",
    answer: "A/B testing compares two versions (A and B) of a webpage, email, or ad to determine which performs better. Test one element at a time (headline, CTA, image, color) with similar audience segments. Run tests until statistically significant. Use results to optimize marketing materials for better performance.",
    category: "optimization",
    keywords: ["a/b testing", "split testing", "test", "optimize", "experiment"]
  },

  // Product Launch
  {
    question: "How to launch a new product?",
    answer: "Launch a new product successfully: 1) Build pre-launch buzz (teasers, waitlist), 2) Identify and target early adopters, 3) Create compelling launch messaging, 4) Coordinate multi-channel campaigns (email, social, PR), 5) Offer launch-exclusive promotions, 6) Leverage influencers and partners, 7) Monitor feedback and iterate quickly, 8) Plan post-launch momentum activities.",
    category: "product",
    keywords: ["product launch", "new product", "launch", "release", "introduce"]
  },

  // Competitor Analysis
  {
    question: "How to analyze competitors?",
    answer: "Analyze competitors effectively: 1) Identify direct and indirect competitors, 2) Study their products, pricing, and positioning, 3) Monitor their marketing channels and messaging, 4) Analyze their strengths and weaknesses, 5) Track their social media engagement, 6) Review customer feedback about them, 7) Identify gaps and opportunities. Use insights to differentiate your offering.",
    category: "strategy",
    keywords: ["competitor", "competition", "analyze", "analysis", "research", "market"]
  },

  // Seasonal Marketing
  {
    question: "How to plan seasonal campaigns?",
    answer: "Plan seasonal campaigns effectively: 1) Identify relevant holidays and events for your audience, 2) Plan 2-3 months in advance, 3) Create themed content and promotions, 4) Build email sequences for pre, during, and post season, 5) Increase ad spend during peak times, 6) Offer limited-time seasonal products/services, 7) Analyze past seasonal performance for insights.",
    category: "marketing",
    keywords: ["seasonal", "campaign", "holiday", "plan", "event", "timing"]
  },

  // Brand Building
  {
    question: "How to build brand awareness?",
    answer: "Build brand awareness through: 1) Consistent brand identity across all touchpoints, 2) Content marketing (valuable, shareable content), 3) Social media presence and engagement, 4) PR and media coverage, 5) Partnerships and collaborations, 6) Community building and events, 7) Influencer marketing, 8) Advertising campaigns. Focus on being memorable and authentic.",
    category: "branding",
    keywords: ["brand", "awareness", "build", "recognition", "visibility", "presence"]
  },

  // Analytics & Reporting
  {
    question: "What analytics should I track?",
    answer: "Track these key analytics: 1) Traffic sources and volumes, 2) Conversion rates by channel, 3) Customer acquisition costs, 4) Revenue and sales metrics, 5) Engagement rates (social, email), 6) Customer lifetime value, 7) Bounce and exit rates, 8) Campaign performance metrics. Use dashboards to visualize trends and make data-driven decisions.",
    category: "analytics",
    keywords: ["analytics", "track", "metrics", "data", "measure", "monitor"]
  },

  // MarketMind Platform Features
  {
    question: "What can MarketMind do?",
    answer: "MarketMind is an AI-powered sales & marketing intelligence platform that helps you: 1) Analyze sales data and trends, 2) Get AI-powered marketing recommendations via chatbot, 3) Generate ad copy and marketing content, 4) Analyze customer sentiment from reviews, 5) Receive smart campaign recommendations, 6) Visualize performance with interactive dashboards, 7) Create multi-language marketing content. It's your complete marketing AI assistant.",
    category: "platform",
    keywords: ["marketmind", "features", "what", "can", "do", "capabilities", "help"]
  },
  {
    question: "How to use the AI chatbot?",
    answer: "Use the AI Marketing Assistant chatbot to: 1) Ask questions about marketing strategies and sales trends, 2) Get personalized recommendations based on your business needs, 3) Learn best practices for campaigns, 4) Understand customer behavior insights, 5) Get content ideas and marketing tips. Simply type your question naturally, and the AI will provide intelligent, actionable responses.",
    category: "platform",
    keywords: ["chatbot", "ai", "assistant", "use", "how", "help"]
  },
  {
    question: "How does the Ad Generator work?",
    answer: "The AI Ad Generator creates marketing content by: 1) You provide product/service details and target audience, 2) Select content type (ad slogan, social post, email, product description), 3) Choose tone and language, 4) AI generates multiple creative variations, 5) You can regenerate or customize. It uses advanced AI to create compelling, conversion-focused copy tailored to your needs.",
    category: "platform",
    keywords: ["ad generator", "generate", "content", "create", "how", "work"]
  },
  {
    question: "What is sentiment analysis?",
    answer: "Sentiment Analysis automatically analyzes customer reviews and feedback to determine emotional tone: Positive (happy, satisfied customers), Negative (complaints, issues), or Neutral (factual, no strong emotion). This helps you understand customer satisfaction, identify problems early, track brand perception, and improve products/services based on real customer voice.",
    category: "platform",
    keywords: ["sentiment", "analysis", "review", "feedback", "customer", "opinion"]
  }
];

// Helper function to find relevant answers based on user query
export function findRelevantAnswer(query: string): TrainingExample | null {
  const lowerQuery = query.toLowerCase();
  
  // First, try to find exact keyword matches
  for (const example of trainingData) {
    const hasKeywordMatch = example.keywords.some(keyword => 
      lowerQuery.includes(keyword.toLowerCase())
    );
    if (hasKeywordMatch) {
      return example;
    }
  }
  
  // If no keyword match, try partial question match
  for (const example of trainingData) {
    if (lowerQuery.includes(example.question.toLowerCase().slice(0, 15))) {
      return example;
    }
  }
  
  return null;
}

// Sales data for analytics
export const salesData = [
  { month: 'Jan', revenue: 45000, orders: 320, customers: 280 },
  { month: 'Feb', revenue: 52000, orders: 380, customers: 340 },
  { month: 'Mar', revenue: 48000, orders: 350, customers: 310 },
  { month: 'Apr', revenue: 61000, orders: 420, customers: 380 },
  { month: 'May', revenue: 55000, orders: 390, customers: 350 },
  { month: 'Jun', revenue: 67000, orders: 470, customers: 420 },
  { month: 'Jul', revenue: 72000, orders: 510, customers: 460 },
  { month: 'Aug', revenue: 68000, orders: 480, customers: 440 },
  { month: 'Sep', revenue: 75000, orders: 530, customers: 480 },
  { month: 'Oct', revenue: 81000, orders: 570, customers: 520 },
  { month: 'Nov', revenue: 88000, orders: 620, customers: 560 },
  { month: 'Dec', revenue: 95000, orders: 680, customers: 610 }
];

export const productPerformance = [
  { name: 'Product A', sales: 45000, growth: 12, category: 'Electronics' },
  { name: 'Product B', sales: 38000, growth: 8, category: 'Clothing' },
  { name: 'Product C', sales: 52000, growth: 18, category: 'Electronics' },
  { name: 'Product D', sales: 29000, growth: -3, category: 'Home' },
  { name: 'Product E', sales: 41000, growth: 15, category: 'Clothing' }
];

export const customerSegments = [
  { segment: 'New Customers', value: 35, count: 1200 },
  { segment: 'Returning', value: 45, count: 1800 },
  { segment: 'VIP', value: 20, count: 450 }
];

export const channelPerformance = [
  { channel: 'Email', conversions: 340, roi: 420 },
  { channel: 'Social Media', conversions: 280, roi: 380 },
  { channel: 'Search Ads', conversions: 510, roi: 290 },
  { channel: 'Display Ads', conversions: 180, roi: 150 },
  { channel: 'Organic', conversions: 620, roi: 850 }
];