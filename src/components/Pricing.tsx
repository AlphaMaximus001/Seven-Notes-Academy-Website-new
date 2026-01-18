import React from 'react';
import { Badge } from "./ui/badge";
import { Timer, Music2, Users, User, Music, Zap, Gift, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Pricing() {
  const navigate = useNavigate();

  const pricingPlans = [
    {
      title: "Western Group Sessions",
      subtitle: "COLLABORATIVE LEARNING",
      icon: Users,
      popular: false,
      borderGradient: "linear-gradient(to bottom right, #3b82f6, #22d3ee)",
      pricing: [
        { level: "Level 1 (Grade 3 & below)", price: "₹6,000", rate: "500" },
        { level: "Level 2 (Grade 4 & 5)", price: "₹8,000", rate: "666" },
        { level: "Level 3 (Grade 6-8)", price: "₹10,000", rate: "833" }
      ],
      features: ["Small group interaction", "1 hour weekly sessions", "Peer performance prep", "Collaborative environment"]
    },
    {
      title: "Western One-on-One",
      subtitle: "PERSONALIZED INSTRUCTION",
      icon: User,
      popular: true,
      // Conic gradient for the "Shimmer" effect
      borderGradient: "conic-gradient(from 0deg, #f97316, #fbbf24, #f97316)",
      pricing: [
        { level: "Level 1 (Grade 3 & below)", price: "₹9,600", rate: "800" },
        { level: "Level 2 (Grade 4 & 5)", price: "₹12,000", rate: "1,000" },
        { level: "Level 3 (Grade 6-8)", price: "₹14,400", rate: "1,200" }
      ],
      features: ["Dedicated personal instructor", "Custom curriculum design", "Flexible scheduling", "Focused 45-min sessions"]
    },
    {
      title: "Indian Vocals",
      subtitle: "TRADITIONAL TRAINING",
      icon: Music,
      popular: false,
      borderGradient: "linear-gradient(to bottom right, #f59e0b, #f97316)",
      pricing: [
        { level: "Level 1 (Grade 3 & below)", price: "₹6,000", rate: "250" },
        { level: "Level 2 (Grade 4 & 5)", price: "₹8,000", rate: "333" },
        { level: "Level 3 (Grade 6-8)", price: "₹10,000", rate: "416" }
      ],
      features: ["Traditional techniques", "2 sessions per week", "Classical & devotional", "Cultural context learning"]
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#0a0a0b' }}>
      
      {/* 1. SINGLE SUBTLE WATERMARK (Non-repeating) */}
      <Music2 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.02] pointer-events-none" 
        style={{ color: '#ffffff' }}
      />

      {/* 2. AMBIENT GLOWS (Spotlights) */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none" style={{ backgroundColor: '#3b82f6' }}></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none" style={{ backgroundColor: '#f97316' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border uppercase" 
               style={{ borderColor: 'rgba(249, 115, 22, 0.3)', color: '#f97316', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', backgroundColor: 'rgba(249, 115, 22, 0.05)' }}>
            Pricing Packages
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight" style={{ color: '#ffffff' }}>
            Structured <span style={{ color: '#f97316' }}>Learning Plans</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#9ca3af' }}>
            Choose a results-driven 3-month curriculum package tailored to your goals.
          </p>

          <div className="mt-8 inline-flex items-center space-x-3 px-5 py-2.5 rounded-2xl border" 
               style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <Gift className="h-5 w-5" style={{ color: '#f97316' }} />
            <span className="text-sm font-medium" style={{ color: '#e5e7eb' }}>
              One-time registration: <span style={{ color: '#fb923c', fontWeight: 'bold' }}>₹1,000</span>
            </span>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-[2.5rem] p-[1.5px] transition-all duration-500 overflow-hidden
                ${plan.popular ? 'lg:scale-105 z-20 popular-card-shimmer' : 'shadow-2xl'} 
              `}
              style={{ background: plan.borderGradient }}
            >
              {/* Shimmer Animation for Popular Card */}
              <style>{`
                .popular-card-shimmer {
                  animation: shimmerRotate 4s linear infinite;
                }
                @keyframes shimmerRotate {
                  0% { filter: hue-rotate(0deg) brightness(1); }
                  50% { filter: hue-rotate(15deg) brightness(1.2); }
                  100% { filter: hue-rotate(0deg) brightness(1); }
                }
              `}</style>

              <div className="relative rounded-[2.4rem] p-8 sm:p-10 space-y-8 flex flex-col justify-between h-full" 
                   style={{ backgroundColor: '#111827', minHeight: '640px' }}>
                
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-2xl border" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                    <plan.icon className="h-7 w-7" style={{ color: '#f97316' }} />
                  </div>
                  {plan.popular && (
                    <div className="text-white border-0 text-[10px] font-bold px-4 py-1.5 uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                         style={{ backgroundColor: '#f97316' }}>
                      Most Popular
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight" style={{ color: '#ffffff' }}>{plan.title}</h3>
                  <p className="uppercase mt-2" style={{ color: '#f97316', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em' }}>
                    {plan.subtitle}
                  </p>
                </div>

                {/* Compact Pricing Table */}
                <div className="space-y-0 rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(255, 255, 255, 0.08)', backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
                  {plan.pricing.map((tier, idx) => (
                    <div 
                      key={idx} 
                      className="flex justify-between items-center p-4"
                      style={{ borderBottom: idx !== plan.pricing.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none' }}
                    >
                      <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: '#9ca3af' }}>{tier.level}</span>
                      <div className="text-right">
                        <span className="text-lg font-bold" style={{ color: '#ffffff', textShadow: '0 0 10px rgba(255,255,255,0.1)' }}>
                          {tier.price}
                        </span>
                        <div className="text-[9px] font-bold opacity-60" style={{ color: '#9ca3af' }}>
                          (₹{tier.rate}/session)
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  <h4 className="uppercase tracking-[0.2em]" style={{ color: '#6b7280', fontSize: '10px', fontWeight: 'bold' }}>What's Included</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-3">
                        <div className="h-1 w-1 rounded-full" style={{ backgroundColor: '#f97316' }} />
                        <span className="text-xs font-medium" style={{ color: '#d1d5db' }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full py-4 rounded-full font-bold text-white text-sm transition-all active:scale-[0.98]"
                  style={{ 
                    backgroundColor: '#f97316', 
                    boxShadow: plan.popular ? '0 10px 30px -10px rgba(249, 115, 22, 0.6)' : 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Choose This Package
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM SECTION: MUSICAL METAPHOR GLASS CARDS */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="relative flex items-center p-8 rounded-[2.5rem] border overflow-hidden group hover:bg-white/[0.05] transition-all" 
               style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)' }}>
             <Timer className="absolute -right-6 -bottom-6 h-32 w-32 opacity-5 rotate-12 text-white pointer-events-none" />
             <div className="p-4 rounded-2xl mr-5 border shrink-0" style={{ backgroundColor: 'rgba(249, 115, 22, 0.05)', borderColor: 'rgba(249, 115, 22, 0.2)' }}>
                <Timer className="h-6 w-6" style={{ color: '#f97316' }} />
             </div>
             <div className="relative z-10">
                <h4 className="font-bold text-lg" style={{ color: '#ffffff' }}>Consistent Progression</h4>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: '#9ca3af' }}>A structured 3-month metronome of learning with rhythmic assessments.</p>
             </div>
          </div>

          <div className="relative flex items-center p-8 rounded-[2.5rem] border overflow-hidden group hover:bg-white/[0.05] transition-all" 
               style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(12px)' }}>
             <Music2 className="absolute -right-6 -bottom-6 h-32 w-32 opacity-5 -rotate-12 text-white pointer-events-none" />
             <div className="p-4 rounded-2xl mr-5 border shrink-0" style={{ backgroundColor: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
                <Music2 className="h-6 w-6" style={{ color: '#3b82f6' }} />
             </div>
             <div className="relative z-10">
                <h4 className="font-bold text-lg" style={{ color: '#ffffff' }}>Global Scale Grades</h4>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: '#9ca3af' }}>Climb the musical staircase from Level 1 to 3. Determination during trials.</p>
             </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 text-center">
          <p className="text-sm mb-4" style={{ color: '#6b7280' }}>Unsure about your grade level?</p>
          <button 
            onClick={() => navigate('/booking')}
            className="font-bold text-sm border-b-2 pb-1 transition-all"
            style={{ color: '#ffffff', borderColor: '#f97316', backgroundColor: 'transparent', cursor: 'pointer' }}
          >
            Start Your Free Trial Session &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}