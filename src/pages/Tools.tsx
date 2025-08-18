import React, { useEffect } from "react";
import { MarketplaceHeader } from "@/components/layout/MarketplaceHeader";

// SEO metadata for Tools page
const SEO_DATA = {
  title: "PromptEmpire - AI Tools | Professional AI Assistant Tools",
  description: "Access powerful AI tools and assistants for prompt generation, optimization, and creative workflows at PromptEmpire.",
  keywords: "AI tools, prompt assistant, AI generators, creative tools, prompt optimization"
};

const Tools = () => {
  useEffect(() => {
    // Set page metadata for SEO
    document.title = SEO_DATA.title;
    
    const metaDescription = document.querySelector('meta[name="description"]') || document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    metaDescription.setAttribute('content', SEO_DATA.description);
    if (!document.querySelector('meta[name="description"]')) {
      document.head.appendChild(metaDescription);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]') || document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    metaKeywords.setAttribute('content', SEO_DATA.keywords);
    if (!document.querySelector('meta[name="keywords"]')) {
      document.head.appendChild(metaKeywords);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header with blue theme */}
      <MarketplaceHeader currentPage="tools" />
      
      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 py-8">
        {/* Hero Section with Blue Theme */}
        <section className="rounded-2xl mt-6 bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
          <div className="h-96 w-full rounded-xl bg-white/10 p-6 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black tracking-tight">AI TOOLS & ASSISTANTS</h1>
              <p className="mt-4 text-lg">
                Powerful AI tools to enhance your creative workflow and optimize your prompts.
              </p>
              <div className="mt-6 flex gap-4">
                <button className="px-6 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors">
                  Explore Tools
                </button>
                <button className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
                  Start Creating
                </button>
              </div>
            </div>
            <div className="hidden md:block h-full aspect-square rounded-xl bg-white/20 flex items-center justify-center">
              <div className="text-6xl opacity-50">🔧</div>
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Featured Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Tool Cards */}
            {[
              { name: "Prompt Generator", desc: "Generate creative prompts automatically", icon: "✨" },
              { name: "Style Optimizer", desc: "Optimize your prompts for better results", icon: "🎨" },
              { name: "Batch Processor", desc: "Process multiple prompts efficiently", icon: "⚡" },
              { name: "Quality Checker", desc: "Analyze and improve prompt quality", icon: "🔍" },
              { name: "Tag Suggester", desc: "Suggest relevant tags for your prompts", icon: "🏷️" },
              { name: "Trend Analyzer", desc: "Analyze market trends and patterns", icon: "📈" }
            ].map((tool, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border hover:border-blue-500/50 transition-colors cursor-pointer">
                <div className="text-3xl mb-4">{tool.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{tool.name}</h3>
                <p className="text-muted-foreground text-sm">{tool.desc}</p>
                <button className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors">
                  Try Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Structured Data for SEO */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "PromptEmpire Tools",
            "description": "AI tools and assistants for prompt generation and optimization",
            "url": "https://promptempire.com/tools",
            "applicationCategory": "CreativeWork"
          })
        }}
      />
    </div>
  );
};

export default Tools;