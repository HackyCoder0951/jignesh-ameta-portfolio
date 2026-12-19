import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "./ui/button";
import { skillCategories, skillIconMap, getSkillLevel } from "@/data/skills";
import SkillsRadarChart from "./SkillsRadarChart";

const SkillsSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true, 
      align: "center",
      skipSnaps: false,
      dragFree: false,
    },
    [autoplayPlugin.current]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const getSlideClass = (index: number) => {
    const totalSlides = skillCategories.length;
    const diff = (index - selectedIndex + totalSlides) % totalSlides;
    
    if (diff === 0) {
      return "scale-100 opacity-100 z-20";
    } else if (diff === 1 || diff === totalSlides - 1) {
      return "scale-[0.85] opacity-70 z-10";
    } else {
      return "scale-[0.7] opacity-40 z-0";
    }
  };

  return (
    <section id="skills" className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-heading gradient-text">Skills & Expertise</h2>
          <p className="section-subheading mx-auto">
            A comprehensive toolkit built through hands-on experience in system administration, 
            backend development, and infrastructure management.
          </p>
        </div>

        {/* Radar Chart Summary */}
        <div className="max-w-xl mx-auto mb-16">
          <SkillsRadarChart />
        </div>

        {/* Skills Carousel */}
        <div className="relative px-10">
          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 h-12 w-12 rounded-full bg-background/80 backdrop-blur-sm border border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
            onClick={scrollNext}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Carousel Container */}
          <div className="overflow-hidden " ref={emblaRef}>
            <div className="flex touch-pan-y">
              {skillCategories.map((category, index) => (
                <div 
                  key={category.title}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-3"
                >
                  <div 
                    className={`glass-card-hover p-4 h-full transition-all duration-500 ease-out ${getSlideClass(index)}`}
                  >
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <category.icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-3">
                      {category.skills.map((skill) => {
                        const Icon = skillIconMap[skill.name];
                        const skillLevel = getSkillLevel(skill.level);
                        return (
                          <div key={skill.name} className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors duration-200">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              {Icon && <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
                              <span className="text-foreground font-medium text-sm truncate">{skill.name}</span>
                            </div>
                            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium flex-shrink-0 ${skillLevel.color}`}>
                              {skillLevel.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {skillCategories.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedIndex 
                    ? "w-8 bg-primary" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                onClick={() => emblaApi?.scrollTo(index)}
              />
            ))}
          </div>
        </div>

        {/* Quick Skills Tags 
        <div className="mt-6 text-center">
          <p className="text-muted-foreground mb-6">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["PHP", "HTML/CSS", "Android Studio", "Matlab", "Assembly", "Adobe Suite", "IoT", "Arch Linux"].map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>*/}
      </div>
    </section>
  );
};

export default SkillsSection;
