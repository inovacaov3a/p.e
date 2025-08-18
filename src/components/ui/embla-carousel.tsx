import React, { useCallback, useEffect, useState } from 'react';
import { EmblaOptionsType, EmblaCarouselType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/lib/utils';

interface EmblaCarouselProps {
  slides: React.ReactNode[];
  options?: EmblaOptionsType;
  className?: string;
  onNearEnd?: () => void; // For infinite loading
  nearEndThreshold?: number; // Default 0.9 (90%)
}

export const EmblaCarousel: React.FC<EmblaCarouselProps> = ({
  slides,
  options = { loop: true, align: 'start', dragFree: true },
  className,
  onNearEnd,
  nearEndThreshold = 0.9
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  // Near-end detection for infinite loading
  useEffect(() => {
    if (!emblaApi || !onNearEnd) return;

    const onScroll = () => {
      const progress = emblaApi.scrollProgress();
      if (progress > nearEndThreshold) {
        onNearEnd();
      }
    };

    emblaApi.on('scroll', onScroll);
    return () => {
      emblaApi.off('scroll', onScroll);
    };
  }, [emblaApi, onNearEnd, nearEndThreshold]);

  return (
    <div className={cn("overflow-hidden", className)} ref={emblaRef}>
      <div className="flex gap-4">
        {slides.map((slide, index) => (
          <div key={index} className="flex-shrink-0">
            {slide}
          </div>
        ))}
      </div>
    </div>
  );
};

// Enhanced carousel with controls
interface EmblaCarouselWithControlsProps extends EmblaCarouselProps {
  showControls?: boolean;
}

export const EmblaCarouselWithControls: React.FC<EmblaCarouselWithControlsProps> = ({
  showControls = true,
  ...props
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(props.options);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className={cn("relative", props.className)}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {props.slides.map((slide, index) => (
            <div key={index} className="flex-shrink-0">
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showControls && (
        <>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 rounded-full p-2 shadow-card transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
          >
            <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 rounded-full p-2 shadow-card transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={scrollNext}
            disabled={nextBtnDisabled}
          >
            <svg className="w-4 h-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
};