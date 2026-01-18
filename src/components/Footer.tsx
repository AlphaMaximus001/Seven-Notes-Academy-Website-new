import { Music, Mail, Phone, MapPin, Instagram, Facebook, Youtube, Heart, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: "Pricing", path: "/pricing" },
    { name: "Students", path: "/students" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" }
  ];

  const courses = [
    { name: "Guitar Classes" },
    { name: "Piano/Keyboard" },
    { name: "Drum Classes" },
    { name: "Vocal Training" },
    { name: "Ukulele Classes" },
    { name: "Music Theory" }
  ];

  const socialLinks = [
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" }
  ];

  // Inline styles to guarantee visibility, colors, and SPACING
  const styles = {
    textLight: { color: '#e5e5e5' }, // Very light gray for body text
    textDim: { color: '#9ca3af' },   // Dimmer gray for copyright
    brandOrange: { color: '#f97316' }, // Brand Orange for accents
    // MANUAL ADJUSTMENT: Top 20px, Bottom 128px (Safe for WhatsApp)
    containerPadding: { 
      paddingTop: '20px',     
      paddingBottom: '128px' 
    }
  };

  return (
    <footer className="bg-gt-neutral-900 relative overflow-hidden text-sm">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gt-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gt-secondary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main Container */}
      <div 
        className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12"
        style={styles.containerPadding} 
      >
        
        {/* RESPONSIVE GRID CONFIGURATION:
            - Mobile: grid-cols-1 (Stack)
            - Tablet: md:grid-cols-2 (2x2 Grid)
            - Desktop: lg:grid-cols-4 (4 Columns side-by-side)
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* COLUMN 1: Brand Anchor & Socials */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-gradient-to-r from-gt-primary to-gt-secondary rounded-xl gt-shadow-md">
                  <Music className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Seven Notes Academy</h3>
                </div>
              </div>
              
              <p style={styles.textDim} className="text-sm">
                Empowering musical dreams in Lucknow.
              </p>
            </div>

            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-3 bg-white/5 rounded-xl border border-white/10 text-white transition-all duration-300 hover:bg-white/10 hover:text-[#f97316] hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <span className="w-1 h-4 bg-gt-primary rounded-full mr-3"></span>
              Quick Links
            </h4>
            <ul className="space-y-4 leading-relaxed pl-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    style={styles.textLight}
                    className="hover:text-white transition-colors block opacity-90 hover:opacity-100"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Courses */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <span className="w-1 h-4 bg-gt-primary rounded-full mr-3"></span>
              Our Courses
            </h4>
            <ul className="space-y-4 leading-relaxed pl-4">
              {courses.map((course, index) => (
                <li key={index}>
                  <Link 
                    to="/courses" 
                    style={styles.textLight}
                    className="group flex items-center hover:text-white transition-colors opacity-90 hover:opacity-100"
                  >
                    <ChevronRight 
                      className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform" 
                      style={styles.brandOrange} 
                    />
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
               <span className="w-1 h-4 bg-gt-primary rounded-full mr-3"></span>
              Get in Touch
            </h4>
            
            <div className="space-y-6 pl-4">
              <div className="flex items-start gap-4" style={styles.textLight}>
                <MapPin className="h-5 w-5 text-gt-primary shrink-0 mt-0.5" style={styles.brandOrange} />
                <span className="leading-relaxed">Sector 7, Gomti Nagar Ext,<br />Lucknow, UP 226010</span>
              </div>
              
              <div className="flex items-start gap-4" style={styles.textLight}>
                <Phone className="h-5 w-5 text-gt-primary shrink-0 mt-0.5" style={styles.brandOrange} />
                <span>+91 7827888988</span>
              </div>
              
              <div className="flex items-start gap-4" style={styles.textLight}>
                <Mail className="h-5 w-5 text-gt-primary shrink-0 mt-0.5" style={styles.brandOrange} />
                <span>info@sevennotesacademy.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-xs" style={styles.textDim}>
          <p>© 2024 Seven Notes Academy. All rights reserved.</p>
          
          <div className="flex items-center space-x-8">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms</Link>
            <span className="flex items-center gap-1.5">
              Made with <Heart className="h-3 w-3 text-red-500 fill-current" /> in Lucknow
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}