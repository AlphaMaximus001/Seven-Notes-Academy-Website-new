import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Play, Users, Clock, Sparkles, MapPin, Phone, UserCheck, UsersRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Hero() {
  const navigate = useNavigate();

  return (
    // ADJUSTED PADDING: Reduced pt-24 -> pt-20 to keep buttons visible while adding image margin
    <section id="hero" className="relative overflow-hidden bg-gt-neutral-900 min-h-screen flex items-start lg:items-center pt-20 pb-12 lg:py-0">
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 gt-gradient-dark opacity-95"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gt-primary/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gt-secondary/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      {/* ALIGNMENT FIX: Standardized Padding (px-6 sm:px-12) 
         This creates the "Invisible Line" on the left that matches standard Navbars.
      */}
      <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Layout: Vertical Stack on Mobile, Grid on Desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          
          {/* --- 1. IMAGE SECTION --- */}
          {/* ADDED SPACER: mt-6 to float image below Navbar */}
          <div className="w-full order-1 lg:order-2 mt-6 lg:mt-0">
            <div className="relative w-full h-56 sm:h-72 lg:h-[600px] rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Seven Notes Academy Music Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
            </div>
          </div>

          {/* --- 2. TEXT CONTENT --- */}
          <div className="w-full order-2 lg:order-1 space-y-8">
            
            {/* Headline Block */}
            <div className="space-y-4">
              {/* Badge: White Text */}
              <div className="inline-flex items-center space-x-2 text-white bg-white/10 px-3 py-1 rounded-full w-fit border border-white/20">
                <Sparkles className="h-4 w-4 text-orange-500" />
                <span className="text-xs font-bold tracking-wider uppercase">Premium Music Education</span>
              </div>
              
              {/* H1 Headline: White */}
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
                Discover Your{" "}
                <span className="text-transparent bg-gradient-to-r from-gt-primary via-gt-secondary to-amber-400 bg-clip-text">
                  Musical Talent
                </span>
              </h1>
              
              {/* Body Text: White */}
              <p className="text-base sm:text-lg text-white leading-relaxed max-w-lg mb-6 opacity-90">
                Master guitar, piano, drums, vocals, ukulele, and music theory with certified educators in a professional studio environment.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate('/contact')}
                className="bg-gradient-to-r from-gt-primary to-gt-secondary text-white font-semibold text-base py-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200"
              >
                Book Free Trial Class
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate('/courses')}
                className="bg-transparent border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/40 font-semibold text-base py-6 rounded-xl transition-all duration-200"
              >
                <Play className="h-5 w-5 mr-2" />
                Explore Courses
              </Button>
            </div>

            {/* Feature Grid: Icons Orange-500, Text White */}
            <div className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: UserCheck, text: "Certified Instructors" },
                  { icon: UsersRound, text: "1-on-1 & Small Groups" },
                  { icon: Clock, text: "Flexible Timings" },
                  { icon: Users, text: "All Ages Welcome" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 group">
                    <div style={{ color: '#F97316' }}>
                      <feature.icon className="h-6 w-6 group-hover:scale-110 transition-transform" />
                    </div>
                    <span className="text-base text-white font-medium leading-tight">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info Footer: Icons Gray-400, Text White */}
            <div className="flex flex-col sm:flex-row gap-4 text-sm pt-6 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" style={{ color: '#9CA3AF' }} />
                <span className="text-white">Lucknow, Uttar Pradesh</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" style={{ color: '#9CA3AF' }} />
                <span className="text-white">+91 7827888988</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}