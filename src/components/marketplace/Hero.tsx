import { Button } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { Sparkles, TrendingUp } from "lucide-react";
import heroImage1 from "@/assets/hero-1.jpg";
import heroImage2 from "@/assets/hero-2.jpg";
import heroImage3 from "@/assets/hero-3.jpg";
import heroImage4 from "@/assets/hero-4.jpg";

interface HeroProps {
  title: string;
  subtitle: string;
  showcaseImages: string[];
}

export const Hero: React.FC<HeroProps> = ({ title, subtitle }) => {
  const images = [heroImage1, heroImage2, heroImage3, heroImage4];

  return (
    <section className="relative min-h-[80vh] bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-secondary block">CREATE</span>
                <span className="text-foreground">&</span>
                <span className="text-primary block">SELL</span>
                <span className="text-foreground">PROMPTS</span>
              </h1>
              
              <div className="space-y-2 text-lg text-muted-foreground max-w-lg">
                <p>
                  <span className="text-secondary font-semibold">IMAGES</span> on{" "}
                  <span className="text-primary font-semibold">PROMPTS</span>
                </p>
                <p>
                  <span className="text-foreground font-semibold">EASILY</span> with our{" "}
                  <span className="text-secondary">AI Tool</span>
                </p>
                <p className="text-primary font-semibold text-xl mt-4">
                  EARN with your creations<br />
                  on the same place!
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:shadow-glow-orange text-lg px-8 py-4 h-auto"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                + CREATE
              </Button>
              <Button 
                size="lg" 
                variant="secondary"
                className="bg-gradient-secondary hover:shadow-glow-cyan text-lg px-8 py-4 h-auto"
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                MONETIZE 💰
              </Button>
            </div>
          </div>

          {/* Right Content - Image Showcase */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 rotate-3 hover:rotate-0 transition-transform duration-700">
              <div className="space-y-4">
                <img
                  src={heroImage1}
                  alt="AI Generated Art"
                  className="w-full rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-300"
                />
                <img
                  src={heroImage2}
                  alt="AI Generated Art"
                  className="w-full rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-300"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src={heroImage3}
                  alt="AI Generated Art"
                  className="w-full rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-300"
                />
                <img
                  src={heroImage4}
                  alt="AI Generated Art"
                  className="w-full rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-300"
                />
              </div>
            </div>

            {/* Floating "TO" badge */}
            <div className="absolute top-1/2 right-8 -translate-y-1/2 bg-surface border border-border rounded-lg px-6 py-3 shadow-card">
              <span className="text-2xl font-bold text-foreground">TO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
    </section>
  );
};