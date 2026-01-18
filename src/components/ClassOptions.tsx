import { Monitor, MapPin, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ClassOptions() {
  const navigate = useNavigate();

  const options = [
    {
      title: "Online Classes",
      subtitle: "LEARN FROM ANYWHERE",
      icon: Monitor,
      accentColor: "#3b82f6", // Blue
      glowColor: "rgba(59, 130, 246, 0.1)",
      features: ["HD video sessions", "Flexible scheduling", "Digital resources"],
      pricing: "₹800",
      path: "/contact"
    },
    {
      title: "Studio Classes",
      subtitle: "PREMIUM IN-PERSON EXPERIENCE",
      icon: MapPin,
      accentColor: "#f97316", // Orange
      glowColor: "rgba(249, 115, 22, 0.1)",
      features: ["Professional instruments", "Face-to-face instruction", "Studio environment"],
      pricing: "₹1200",
      path: "/contact"
    }
  ];

  return (
    <section id="class-options" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div 
            className="inline-flex items-center px-4 py-1.5 rounded-full border uppercase"
            style={{ borderColor: 'rgba(249, 115, 22, 0.3)', color: '#ea580c', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.2em' }}
          >
            Flexible Learning Options
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Choose Your <span style={{ color: '#f97316' }}>Learning Style</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Tailored music education designed to fit your lifestyle, whether at home or in the studio.
          </p>
        </div>

        {/* The Monolith Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {options.map((option, index) => (
            <div 
              key={index}
              className="relative flex flex-col justify-between rounded-3xl overflow-hidden transition-all duration-300 hover:scale-[1.01]"
              style={{ 
                backgroundColor: '#111827', 
                border: '1px solid rgba(255, 255, 255, 0.05)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' 
              }}
            >
              {/* 2px Refined Top Accent Bar */}
              <div 
                className="w-full" 
                style={{ height: '2px', backgroundColor: option.accentColor }} 
              />

              <div className="p-8 sm:p-10 space-y-8">
                {/* Ghost Style Icon with Soft Glow */}
                <div className="relative inline-flex items-center justify-center">
                  <div 
                    className="absolute inset-0 rounded-full blur-2xl scale-[2.5]" 
                    style={{ backgroundColor: option.glowColor }} 
                  />
                  <option.icon className="h-10 w-10 relative z-10" style={{ color: option.accentColor }} />
                </div>

                {/* Typography */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight" style={{ color: '#ffffff' }}>
                    {option.title}
                  </h3>
                  <p className="font-bold uppercase" style={{ color: option.accentColor, fontSize: '10px', letterSpacing: '0.15em' }}>
                    {option.subtitle}
                  </p>
                </div>

                {/* Minimalist Features List */}
                <ul className="space-y-4">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <Check className="h-4 w-4 shrink-0" style={{ color: option.accentColor }} />
                      <span className="text-sm font-medium" style={{ color: '#9ca3af' }}>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Pricing & CTA */}
                <div className="pt-8 space-y-6">
                  <div className="flex flex-col">
                    <span className="uppercase tracking-widest mb-1" style={{ color: '#6b7280', fontSize: '10px', fontWeight: 'bold' }}>Starting at</span>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-bold text-white">{option.pricing}</span>
                      <span style={{ color: '#6b7280', fontSize: '12px' }}>/session</span>
                    </div>
                  </div>

                  {/* Full-Width Solid Pill Button */}
                  <button 
                    onClick={() => navigate(option.path)}
                    className="w-full py-4 rounded-full font-bold text-white text-sm shadow-lg transition-all active:scale-[0.98]"
                    style={{ 
                      backgroundColor: option.accentColor, 
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Choose Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm mb-4 italic" style={{ color: '#6b7280' }}>Not sure which path to take?</p>
          <button 
            onClick={() => navigate('/contact')}
            className="font-bold text-sm pb-1 transition-colors"
            style={{ 
              color: '#111827', 
              borderBottom: '2px solid #f97316',
              backgroundColor: 'transparent',
              cursor: 'pointer'
            }}
          >
            Get Expert Guidance &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}