import { useState } from "react";
import { Link } from "react-router-dom";
import ArticleCard from "./ArticleCard";
import { Settings } from "lucide-react";

const articles = [
  {
    category: "azure" as const,
    categoryLabel: "AZURE",
    title: "Azure OpenAI Service Adds GPT-5 Preview",
    description: "Select AI enterprise subscribers can now access the latest frontier model.",
  },
  {
    category: "xbox" as const,
    categoryLabel: "XBOX",
    title: "Xbox March Update: New Game Hubs",
    description: "The Xbox app on PC gets new Game Hubs and easier navigation.",
  },
  {
    category: "windows" as const,
    categoryLabel: "WINDOWS",
    date: "MICROSOFT 365",
    title: "New Teams Client Rollout Completed",
    description: "The faster, lighter new Teams app is now the default for all users.",
  },
  {
    category: "office" as const,
    categoryLabel: "OFFICE 365",
    title: "Office LTSC 2025 Now Available",
    description: "Commercial preview of the next Long Term Servicing Channel release.",
  },
  {
    category: "windows" as const,
    categoryLabel: "SURFACE",
    title: "Surface Pro 10 Firmware Update",
    description: "Improves battery life and fixes a wireless display issue.",
  },
  {
    category: "edge" as const,
    categoryLabel: "MICROSOFT EDGE",
    date: "COPILOT",
    title: "Critical Security Update for Edge Browser",
    description: "A zero-day vulnerability in Chromium that same patch. Update immediately.",
  },
  {
    category: "windows" as const,
    categoryLabel: "WINDOWS 11",
    date: "NEW 24H2",
    title: "Windows 11 Moment 5 Update Released",
    description: "The latest feature drop for Windows 11 brings improvements to Copilot, Widgets, and accessibility features.",
  },
  {
    category: "windows" as const,
    categoryLabel: "VISUAL STUDIO",
    title: "Visual Studio Code 1.98 Release",
    description: "Native Copilot chat improvements and faster Python profiling.",
  },
];

const FeedTabs = () => {
  const [activeTab, setActiveTab] = useState<"all" | "my">("all");

  return (
    <section className="py-8">
      <div className="container">
        <div className="flex gap-6 mb-6 border-b border-border">
          <button
            onClick={() => setActiveTab("all")}
            className={`pb-3 text-sm font-medium transition-colors relative ${
              activeTab === "all"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Updates
            {activeTab === "all" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("my")}
            className={`pb-3 text-sm font-medium transition-colors relative ${
              activeTab === "my"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            My Feed
            {activeTab === "my" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {activeTab === "all" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.map((article, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <ArticleCard {...article} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-muted-foreground mb-4">
              You haven't selected any interests yet.
            </p>
            <Link to="/personalize" className="inline-flex items-center gap-2 text-primary hover:underline text-sm">
              <Settings className="h-4 w-4" />
              Personalize your feed
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeedTabs;
