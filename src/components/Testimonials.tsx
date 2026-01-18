import React from 'react';
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Quote, Trophy, Medal } from "lucide-react";

export function Testimonials() {
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Arjun Sharma",
      instrument: "Guitar",
      testimonial: "Seven Notes Academy transformed my musical journey completely. I went from zero guitar to playing my favorite songs fluently.",
      achievement: "Grade 5 City Festival Performer",
      verified: true
    }
    // ... add Priya, Rahul, Ananya here
  ];

  return (
    <section id="testimonials" className="py-24" style={{ backgroundColor: '#030712' }}>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl lg:text-6xl font-bold text-center mb-20" style={{ color: '#ffffff' }}>
          What Our <span style={{ color: '#f97316' }}>Students Say</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((student, index) => (
            <div key={index} className="p-8 rounded-3xl border border-white/10 backdrop-blur-md" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold" style={{ color: '#ffffff' }}>{student.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span style={{ color: '#9ca3af' }}>{student.instrument}</span>
                    <div className="flex items-center" style={{ color: '#10b981' }}>
                      <CheckCircle2 className="h-3.5 w-3.5 fill-current mr-1" />
                      <span style={{ fontSize: '10px', fontWeight: 'bold' }}>VERIFIED STUDENT</span>
                    </div>
                  </div>
                </div>
                <Quote className="h-10 w-10 opacity-10 text-white" />
              </div>

              {/* Luminous Achievement Badge */}
              <div className="flex items-center space-x-4 p-4 rounded-2xl border border-orange-500/20 mb-6" style={{ backgroundColor: 'rgba(249, 115, 22, 0.08)' }}>
                <Trophy className="h-5 w-5 text-orange-500" />
                <p className="text-sm font-bold" style={{ color: '#ffffff' }}>{student.achievement}</p>
              </div>

              <p className="text-lg italic leading-relaxed" style={{ color: '#d1d5db' }}>"{student.testimonial}"</p>
            </div>
          ))}
        </div>

        {/* CTA Button - FIXED NAVIGATION */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => navigate('/contact')}
            className="px-10 py-5 rounded-2xl font-bold text-white transition-all hover:scale-105 active:scale-95"
            style={{ backgroundColor: '#f97316', border: 'none', cursor: 'pointer' }}
          >
            Join Our Success Stories →
          </button>
        </div>
      </div>
    </section>
  );
}