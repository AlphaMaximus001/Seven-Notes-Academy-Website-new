import { useNavigate } from "react-router-dom";
import { 
  Trophy, 
  TrendingUp, 
  Medal, 
  CheckCircle2, 
  Quote 
} from "lucide-react";

export function StudentsShowcase() {
  const navigate = useNavigate();

  const featuredStudents = [
    {
      name: "Arjun Sharma",
      instrument: "Guitar",
      quote: "The personalized attention at Seven Notes transformed my playing style. I never thought I'd perform at a city festival!",
      achievement: "Grade 5 • City Festival Performer",
      accentColor: "#f97316", // Brand Orange
      bgGlow: "rgba(249, 115, 22, 0.15)"
    },
    {
      name: "Priya Verma", 
      instrument: "Piano",
      quote: "From basic keys to Rockschool certification, the journey has been incredible. The teachers truly care about our growth.",
      achievement: "Grade 7 • Rockschool Certified",
      accentColor: "#3b82f6", // Piano Blue
      bgGlow: "rgba(59, 130, 246, 0.15)"
    }
  ];

  return (
    <section id="students" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#0a0a0b' }}>
      
      {/* REFINED STAGE BACKGROUND: Brand Orange Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none" 
           style={{ backgroundColor: 'rgba(249, 115, 22, 0.05)' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/10" 
               style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
            <TrendingUp className="h-4 w-4" style={{ color: '#f97316' }} />
            <span style={{ fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ffffff' }}>Student Success</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight" style={{ color: '#ffffff' }}>
            What Our <span style={{ color: '#f97316' }}>Students Say</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#9ca3af' }}>
            Real stories of growth and achievement from the Seven Notes community.
          </p>
        </div>

        {/* POLISHED STUDENT CARDS: Glassmorphism Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {featuredStudents.map((student, index) => (
            <div 
              key={index} 
              className="group relative rounded-[2.5rem] p-8 transition-all duration-500 shadow-2xl overflow-hidden backdrop-blur-lg border border-white/10" 
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            >
              <div className="relative z-10 flex flex-col h-full space-y-8">
                
                {/* Profile Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold tracking-tight" style={{ color: '#ffffff' }}>{student.name}</h3>
                    <div className="flex items-center space-x-2 text-sm">
                      <span style={{ color: '#9ca3af' }}>{student.instrument}</span>
                      <span style={{ color: '#4b5563' }}>•</span>
                      
                      {/* VIBRANT EMERALD VERIFIED TEXT */}
                      <div className="flex items-center" style={{ color: '#10b981' }}>
                        <CheckCircle2 className="h-3.5 w-3.5 fill-current mr-1.5" />
                        <span style={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Verified Student</span>
                      </div>
                    </div>
                  </div>
                  <Quote className="h-10 w-10 opacity-10" style={{ color: '#ffffff' }} />
                </div>

                {/* LUMINOUS ACHIEVEMENT BADGE */}
                <div 
                  className="flex items-center space-x-4 p-5 rounded-2xl border" 
                  style={{ 
                    backgroundColor: 'rgba(249, 115, 22, 0.08)', 
                    borderColor: 'rgba(249, 115, 22, 0.2)'
                  }}
                >
                  <div className="p-2.5 rounded-xl" style={{ backgroundColor: 'rgba(249, 115, 22, 0.15)' }}>
                    <Trophy className="h-5 w-5" style={{ color: '#f97316' }} />
                  </div>
                  <div className="space-y-0.5">
                    <div style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', color: '#6b7280', letterSpacing: '0.1em' }}>Academy Milestone</div>
                    <p className="text-sm font-bold tracking-tight" style={{ color: '#ffffff' }}>{student.achievement}</p>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-lg italic leading-relaxed" style={{ color: '#d1d5db' }}>
                  "{student.quote}"
                </p>
                
              </div>
            </div>
          ))}
        </div>

        {/* Final Success CTA - Now navigates to /contact */}
        <div className="mt-24 text-center">
          <button 
            onClick={() => navigate('/contact')}
            className="px-10 py-5 rounded-2xl font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-xl"
            style={{ backgroundColor: '#f97316', cursor: 'pointer', border: 'none' }}
          >
            Join Our Success Stories &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}