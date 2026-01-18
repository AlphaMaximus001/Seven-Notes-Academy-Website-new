import { Button } from "./ui/button";
import { Brain, Heart, TrendingUp, Users, Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ParentsBenefits() {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: Brain,
      title: "Cognitive Development",
      description: "Music education enhances memory, problem-solving skills, and academic performance.",
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
      stat: "32%",
      statLabel: "Better Scores"
    },
    {
      icon: Heart,
      title: "Emotional Intelligence",
      description: "Learning music helps children express emotions, build confidence, and develop resilience.",
      iconColor: "text-red-600",
      iconBg: "bg-red-50",
      stat: "85%",
      statLabel: "More Confidence"
    },
    {
      icon: TrendingUp,
      title: "Discipline & Focus",
      description: "Regular practice instills self-discipline, time management, and goal-setting abilities.",
      iconColor: "text-purple-600",
      iconBg: "bg-purple-50",
      stat: "45%",
      statLabel: "Better Focus"
    },
    {
      icon: Users,
      title: "Social Skills",
      description: "Group classes and performances nurture teamwork, communication, and leadership qualities.",
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
      stat: "90%",
      statLabel: "Teamwork"
    }
  ];

  return (
    <section className="relative bg-slate-50 py-12 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-1.5 rounded-full mb-6 shadow-sm border border-gray-100">
            <Sparkles className="h-4 w-4 text-gt-primary" />
            <span className="text-xs font-bold text-gt-primary tracking-wide uppercase">Why Music for your kid</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Give Your Child the{" "}
            <span className="text-transparent bg-gradient-to-r from-gt-primary via-gt-secondary to-purple-600 bg-clip-text">
              Gift of Music
            </span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            While homework teaches academics, music education nurtures creativity, emotional well-being, 
            and skills that last a lifetime.
          </p>
        </div>

        {/* The Benefit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 max-w-5xl mx-auto mb-12 sm:mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-5 md:p-8 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon Container - Bubble Style */}
              <div className={`w-12 h-12 ${benefit.iconBg} rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`h-6 w-6 ${benefit.iconColor}`} />
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                {benefit.description}
              </p>

              {/* Stats - Compact & Bold */}
              <div className="mt-auto pt-4 border-t border-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-2xl sm:text-3xl font-extrabold ${benefit.iconColor} block`}>
                      {benefit.stat}
                    </span>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                      {benefit.statLabel}
                    </span>
                  </div>
                  
                  {/* Hover Arrow (Hidden on mobile by default or kept distinct) */}
                  <div className={`w-8 h-8 rounded-full ${benefit.iconBg} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0`}>
                     <ArrowRight className={`h-4 w-4 ${benefit.iconColor}`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => navigate('/contact')}
            className="bg-gradient-to-r from-gt-primary to-gt-secondary text-white font-semibold px-8 py-4 h-auto rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
          >
            Start Their Journey Today
          </Button>
          <p className="mt-4 text-xs sm:text-sm text-gray-500">
            Book a free trial class to see the difference yourself.
          </p>
        </div>

      </div>
    </section>
  );
}