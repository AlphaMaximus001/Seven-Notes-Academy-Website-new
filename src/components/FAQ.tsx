import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Music, 
  Clock, 
  ShieldCheck, 
  HelpCircle,
  Music2
} from "lucide-react";

export function FAQ() {
  const faqCategories = [
    {
      title: "Enrollment & Classes",
      icon: <Music className="h-5 w-5" style={{ color: '#f97316' }} />,
      questions: [
        {
          id: "item-1",
          question: "How do I enroll in a course?",
          answer: "You can enroll by clicking any 'Choose Plan' or 'Book Trial' button. After a brief assessment during your trial class, we will finalize your level and schedule."
        },
        {
          id: "item-2",
          question: "What is the duration of each package?",
          answer: "Our structured learning plans are typically designed as 3-month curriculum packages to ensure consistent progression and mastery."
        }
      ]
    },
    {
      title: "Schedules & Logistics",
      icon: <Clock className="h-5 w-5" style={{ color: '#f97316' }} />,
      questions: [
        {
          id: "item-3",
          question: "Can I choose my own class timings?",
          answer: "Yes, we offer flexible scheduling for One-on-One sessions. Group sessions have fixed weekly slots which you can choose during enrollment."
        },
        {
          id: "item-4",
          question: "What happens if I miss a class?",
          answer: "We offer compensatory sessions for One-on-One classes with 24-hour prior notice. Group classes include session recordings for you to catch up."
        }
      ]
    },
    {
      title: "Certifications & Exams",
      icon: <ShieldCheck className="h-5 w-5" style={{ color: '#f97316' }} />,
      questions: [
        {
          id: "item-5",
          question: "Do you provide certifications?",
          answer: "Yes, Seven Notes Academy provides milestone certificates upon the completion of each grade level and successful assessment."
        }
      ]
    }
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#030712' }}>
      
      {/* 1. BACKGROUND WATERMARK (Deep Layer) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ zIndex: 0 }}>
        <Music2 
          className="w-[600px] h-[600px]" 
          style={{ color: '#ffffff', opacity: 0.02 }} 
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative" style={{ zIndex: 10 }}>
        
        {/* Header Section */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
            <HelpCircle className="h-4 w-4" style={{ color: '#f97316' }} />
            <span style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ffffff' }}>Support Center</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight" style={{ color: '#ffffff' }}>
            Everything You <span style={{ color: '#f97316' }}>Need to Know</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#9ca3af' }}>
            Common questions about our curriculum, scheduling, and musical journey.
          </p>
        </div>

        {/* FAQ Accordion Grid */}
        <div className="space-y-16">
          {faqCategories.map((category, idx) => (
            <div key={idx} className="space-y-6">
              <div className="flex items-center space-x-3 mb-2">
                {category.icon}
                <h3 className="text-sm font-bold tracking-[0.15em] uppercase" style={{ color: '#ffffff' }}>{category.title}</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full space-y-4">
                {category.questions.map((faq) => (
                  <AccordionItem 
                    key={faq.id} 
                    value={faq.id}
                    className="border border-white/10 rounded-2xl overflow-hidden px-2 transition-all backdrop-blur-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}
                  >
                    <AccordionTrigger className="text-left px-4 py-6 font-semibold hover:no-underline transition-colors group" style={{ color: '#ffffff' }}>
                      <span className="group-hover:text-orange-500 transition-colors">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-6 leading-relaxed" style={{ color: '#9ca3af' }}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        {/* --- DARK SUPPORT HUB: Increased Spacing (mt-40) --- */}
        <div className="mt-40 p-1 rounded-[2.6rem] bg-gradient-to-b from-white/10 to-transparent">
          <div className="p-10 rounded-[2.5rem] relative overflow-hidden backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)' }}>
            
            <div className="text-center mb-12">
              <h4 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>Still Have Questions?</h4>
              <p style={{ color: '#6b7280' }}>Our support team is ready to assist you on your musical path.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* WhatsApp Card */}
              <div className="p-8 rounded-[2rem] border border-white/5 flex flex-col items-center text-center space-y-5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
                <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.2))' }}>
                  <MessageCircle className="h-7 w-7" style={{ color: '#10b981' }} />
                </div>
                <div>
                  <div className="font-bold text-base text-white">WhatsApp</div>
                  <div style={{ fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.1em' }}>Instant Chat</div>
                </div>
                <button className="w-full py-4 rounded-full font-bold text-sm text-white transition-all active:scale-95 border-none cursor-pointer" style={{ backgroundColor: '#f97316' }}>
                  Chat With Us
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-8 rounded-[2rem] border border-white/5 flex flex-col items-center text-center space-y-5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
                <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(59, 130, 246, 0.05)', filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.2))' }}>
                  <Phone className="h-7 w-7" style={{ color: '#3b82f6' }} />
                </div>
                <div>
                  <div className="font-bold text-base text-white">Call Support</div>
                  <div style={{ fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.1em' }}>10 AM - 8 PM</div>
                </div>
                <button className="w-full py-4 rounded-full font-bold text-sm text-white transition-all active:scale-95 border-none cursor-pointer" style={{ backgroundColor: '#f97316' }}>
                  Call Us Now
                </button>
              </div>

              {/* Email Card */}
              <div className="p-8 rounded-[2rem] border border-white/5 flex flex-col items-center text-center space-y-5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
                <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(168, 85, 247, 0.05)', filter: 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.2))' }}>
                  <Mail className="h-7 w-7" style={{ color: '#a855f7' }} />
                </div>
                <div>
                  <div className="font-bold text-base text-white">Email Us</div>
                  <div style={{ fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.1em' }}>Response in 24h</div>
                </div>
                <a href="mailto:hello@sevennotes.com" className="font-bold text-sm transition-all" style={{ color: '#f97316', borderBottom: '2px solid rgba(249, 115, 22, 0.3)', textDecoration: 'none' }}>
                  hello@sevennotes.com
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}