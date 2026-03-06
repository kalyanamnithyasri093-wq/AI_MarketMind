import { createBrowserRouter } from "react-router";
import Dashboard from "./pages/Dashboard";
import AIChatbot from "./pages/AIChatbot";
import AdGenerator from "./pages/AdGenerator";
import SentimentAnalysis from "./pages/SentimentAnalysis";
import CampaignRecommendations from "./pages/CampaignRecommendations";
import Analytics from "./pages/Analytics";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
  },
  {
    path: "/chatbot",
    Component: AIChatbot,
  },
  {
    path: "/ad-generator",
    Component: AdGenerator,
  },
  {
    path: "/sentiment",
    Component: SentimentAnalysis,
  },
  {
    path: "/campaigns",
    Component: CampaignRecommendations,
  },
  {
    path: "/analytics",
    Component: Analytics,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
