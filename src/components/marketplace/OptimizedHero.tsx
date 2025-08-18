import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, TrendingUp } from 'lucide-react';
import heroImage1 from '@/assets/hero-1.jpg';
import heroImage2 from '@/assets/hero-2.jpg';
import heroImage3 from '@/assets/hero-3.jpg';
import heroImage4 from '@/assets/hero-4.jpg';

interface OptimizedHeroProps {
  title: string;
  subtitle: string;
  showcaseImages?: string[];
}

export const OptimizedHero: React.FC<OptimizedHeroProps> = ({ 
  title, 
  subtitle 
}) => {
  const images = [heroImage1, heroImage2, heroImage3, heroImage4];

  return (
    <section className="h-section-hero bg-gradient-marketplace rounded-2xl mx-4 mt-6 overflow-hidden relative">
      <div className="h-full w-full bg-black/10 backdrop-blur-[1px] relative">
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            
            {/* Left Content */}
            <div className="space-y-6 text-black">
              <div className="space-y-2">
                <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  {title}
                </h1>
                <p className="text-lg font-medium opacity-90">
                  {subtitle}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-black/80 hover:bg-black/90 text-white border-0 text-lg px-8 py-4 h-auto font-semibold"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  + CREATE
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-black/60 text-black hover:bg-black/10 bg-white/20 backdrop-blur-sm text-lg px-8 py-4 h-auto font-semibold"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  MONETIZE 💰
                </Button>
              </div>
            </div>

            {/* Right Content - Showcase Images */}
            <div className="hidden lg:block relative">
              <div className="grid grid-cols-2 gap-3 transform rotate-2 hover:rotate-0 transition-transform duration-700">
                <div className="space-y-3">
                  <img
                    src={heroImage1}
                    alt="AI Generated Art"
                    className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                    loading="eager"
                  />
                  <img
                    src={heroImage2}
                    alt="AI Generated Art"
                    className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                    loading="eager"
                  />
                </div>
                <div className="space-y-3 mt-6">
                  <img
                    src={heroImage3}
                    alt="AI Generated Art"
                    className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                    loading="eager"
                  />
                  <img
                    src={heroImage4}
                    alt="AI Generated Art"
                    className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating "TO" element */}
              <div className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-4 py-2 shadow-lg">
                <span className="text-xl font-black text-black">TO</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-transparent pointer-events-none" />
      </div>
    </section>
  );
};