import { Music, Star, Play, ChevronRight, Calendar, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Courses() {
  const navigate = useNavigate();

  const courses = [
    {
      title: "Guitar Mastery",
      category: "STRINGS",
      image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80",
      level: "Beginner",
      duration: "12 wks",
      rating: 4.9,
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "Piano Excellence",
      category: "KEYS",
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=800&q=80",
      level: "All Levels",
      duration: "16 wks",
      rating: 4.8,
      gradient: "from-blue-600 to-blue-400"
    },
    {
      title: "Drum Dynamics",
      category: "PERCUSSION",
      image: "https://images.unsplash.com/photo-1571327073757-71d13c24de30?auto=format&fit=crop&w=800&q=80",
      level: "Beginner",
      duration: "10 wks",
      rating: 4.7,
      gradient: "from-purple-600 to-purple-400"
    },
    {
      title: "Vocal Training",
      category: "VOCALS",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      level: "All Levels",
      duration: "14 wks",
      rating: 4.9,
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Ukulele Fun",
      category: "STRINGS",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
      level: "Beginner",
      duration: "8 wks",
      rating: 4.8,
      gradient: "from-green-600 to-green-400"
    },
    {
      title: "Music Theory",
      category: "THEORY",
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
      level: "All Levels",
      duration: "12 wks",
      rating: 4.6,
      gradient: "from-amber-500 to-yellow-500"
    }
  ];

  return (
    <section id="courses" className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Course Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
            <Music className="h-4 w-4 text-orange-600" />
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">World-Class Education</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Master Your <span className="text-orange-500">Instrument</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Comprehensive courses designed for every skill level, taught by professional musicians.
          </p>
        </div>

        {/* Course List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course, index) => (
            <div 
              key={index}
              onClick={() => navigate('/contact')}
              className="group relative bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-4 cursor-pointer 
                         transition-all duration-300 hover:border-orange-200 active:scale-[0.98] active:bg-gray-50"
            >
              {/* Left: Thumbnail Image */}
              <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden shadow-inner bg-gray-100">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-20`}></div>
              </div>

              {/* Middle: Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-center h-20">
                <div className="text-[10px] font-bold tracking-[0.15em] text-orange-500 uppercase mb-1">
                  {course.category}
                </div>

                <h3 className="text-base font-bold text-gray-900 truncate pr-2 leading-tight mb-1">
                  {course.title}
                </h3>

                <div className="flex items-center text-xs text-gray-500 truncate">
                   <span>{course.level}</span>
                   <span className="mx-2 text-gray-300">•</span>
                   <span>{course.duration}</span>
                   <span className="mx-2 text-gray-300">•</span>
                   <span className="flex items-center font-semibold text-gray-700">
                     <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
                     {course.rating}
                   </span>
                </div>
              </div>

              {/* Right: Action Arrow */}
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors shrink-0">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Premium Dark Consultation Banner - FORCE FIXED VISIBILITY */}
        <div 
          className="mt-16 relative overflow-hidden rounded-3xl p-8 sm:p-12 text-center shadow-2xl"
          style={{ backgroundColor: '#111827' }} /* Deep charcoal/black */
        >
           <div className="relative z-10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: '#ffffff' }}>
                  Not sure where to start?
                </h3>
                <p className="text-sm sm:text-base max-w-lg mx-auto leading-relaxed" style={{ color: '#9ca3af' }}>
                  Book a free consultation with our music experts to find the perfect instrument and learning path for your goals.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {/* Primary Action Button - Forced Orange */}
                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto font-bold px-8 py-4 rounded-xl shadow-lg transition-all active:scale-95"
                  style={{ 
                    backgroundColor: '#f97316', 
                    color: '#ffffff',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Get Free Consultation
                </button>
                
                {/* Secondary Action Button - Forced Outline */}
                <button 
                  onClick={() => navigate('/booking')}
                  className="w-full sm:w-auto font-semibold px-8 py-4 rounded-xl transition-all"
                  style={{ 
                    backgroundColor: 'transparent',
                    color: '#ffffff',
                    border: '1px solid #4b5563', 
                    cursor: 'pointer'
                  }}
                >
                  <div className="flex items-center justify-center">
                    <Play className="h-4 w-4 mr-2" />
                    Book Trial Class
                  </div>
                </button>
              </div>
           </div>
           
           {/* Decorative Design Elements */}
           <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] -mr-32 -mt-32" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)' }}></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-[80px] -ml-32 -mb-32" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}></div>
        </div>

      </div>
    </section>
  );
}