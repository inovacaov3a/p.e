import React, { useEffect } from "react";
import { MarketplaceHeader } from "@/components/layout/MarketplaceHeader";

// SEO metadata for Academy page
const SEO_DATA = {
  title: "PromptEmpire - Academy | Learn AI Prompt Engineering",
  description: "Master the art of prompt engineering with comprehensive courses, tutorials, and resources at PromptEmpire Academy.",
  keywords: "prompt engineering, AI education, tutorials, courses, learning, prompt techniques"
};

const Academy = () => {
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
      {/* Header with red theme */}
      <MarketplaceHeader currentPage="academy" />
      
      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 py-8">
        {/* Hero Section with Red Theme */}
        <section className="rounded-2xl mt-6 bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
          <div className="h-96 w-full rounded-xl bg-white/10 p-6 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black tracking-tight">PROMPT ENGINEERING ACADEMY</h1>
              <p className="mt-4 text-lg">
                Master the art and science of prompt engineering with expert-led courses and tutorials.
              </p>
              <div className="mt-6 flex gap-4">
                <button className="px-6 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors">
                  Start Learning
                </button>
                <button className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
                  Browse Courses
                </button>
              </div>
            </div>
            <div className="hidden md:block h-full aspect-square rounded-xl bg-white/20 flex items-center justify-center">
              <div className="text-6xl opacity-50">🎓</div>
            </div>
          </div>
        </section>

        {/* Course Categories */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Course Cards */}
            {[
              { name: "Beginner Fundamentals", desc: "Learn the basics of prompt engineering", level: "Beginner", icon: "🌱" },
              { name: "Advanced Techniques", desc: "Master complex prompting strategies", level: "Advanced", icon: "🚀" },
              { name: "Visual Art Prompts", desc: "Specialize in image generation prompts", level: "Intermediate", icon: "🎨" },
              { name: "Business Applications", desc: "Apply prompting in business contexts", level: "Intermediate", icon: "💼" },
              { name: "Creative Writing", desc: "Enhance creative writing with AI", level: "Beginner", icon: "✍️" },
              { name: "Technical Writing", desc: "Technical documentation and coding", level: "Advanced", icon: "⚙️" }
            ].map((course, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border hover:border-red-500/50 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{course.icon}</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                    course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {course.level}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{course.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{course.desc}</p>
                <button className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm transition-colors">
                  Start Course
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-12 bg-card rounded-lg p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Academy Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-red-500">10K+</div>
              <div className="text-muted-foreground">Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500">50+</div>
              <div className="text-muted-foreground">Courses</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500">95%</div>
              <div className="text-muted-foreground">Completion Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500">4.8⭐</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </section>
      </main>

      {/* Structured Data for SEO */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "PromptEmpire Academy",
            "description": "Online education platform for prompt engineering and AI skills",
            "url": "https://promptempire.com/academy"
          })
        }}
      />
    </div>
  );
};

export default Academy;