import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play,
  Star,
  Users,
  TrendingUp,
  Shield
} from 'lucide-react';
import useGSAP, { fadeInUp, scaleIn, floatingAnimation } from '../../hooks/useGSAP';

const Hero = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const statsRef = useRef(null);
  const mockupRef = useRef(null);

  // Hero animations
  useGSAP(() => {
    // Badge animation
    fadeInUp(badgeRef.current, { duration: 0.6, delay: 0.2 });
    
    // Title animation
    fadeInUp(titleRef.current, { duration: 0.8, delay: 0.4, y: 40 });
    
    // Subtitle animation
    fadeInUp(subtitleRef.current, { duration: 0.8, delay: 0.6, y: 30 });
    
    // CTA buttons animation
    scaleIn(ctaRef.current?.children, { 
      duration: 0.7, 
      delay: 0.8, 
      stagger: 0.15,
      scale: 0.9 
    });
    
    // Stats animation
    fadeInUp(statsRef.current?.children, { 
      duration: 0.6, 
      delay: 1.2, 
      stagger: 0.1,
      y: 20 
    });
    
    // Floating mockup animation
    floatingAnimation(mockupRef.current, { duration: 4, y: 15 });
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-br from-orange-400/20 to-amber-400/20 rounded-full blur-3xl"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium mb-6 opacity-0">
              <Star className="w-4 h-4 fill-current" />
              <span>Trusted by 5,000+ Restaurants</span>
            </div>
            
            <h1 ref={titleRef} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight opacity-0">
              {t.heroTitle}
            </h1>
            
            <p ref={subtitleRef} className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 opacity-0">
              {t.heroSubtitle}
            </p>
            
            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all group opacity-0"
              >
                {t.heroButton}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 transition-all group opacity-0">
                <Play className="w-5 h-5 text-emerald-500" />
                {t.heroSecondary}
              </button>
            </div>
            
            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center opacity-0">
                <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 mb-1">
                  <Users className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">5K+</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Restaurants</p>
              </div>
              <div className="text-center opacity-0">
                <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 mb-1">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">40%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">More Revenue</p>
              </div>
              <div className="text-center opacity-0">
                <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 mb-1">
                  <Shield className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Uptime</p>
              </div>
            </div>
          </div>
          
          {/* Hero Image / Mockup */}
          <div ref={mockupRef} className="relative">
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
              {/* Browser Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-700 rounded-lg px-4 py-1.5 text-sm text-gray-400">
                    app.fastorder.com/dashboard
                  </div>
                </div>
              </div>
              
              {/* Dashboard Mockup */}
              <div className="p-6 bg-gray-900">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-4">
                    <p className="text-emerald-100 text-sm">Today's Revenue</p>
                    <p className="text-white text-2xl font-bold">$3,240</p>
                    <p className="text-emerald-200 text-xs">+12% from yesterday</p>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">Active Orders</p>
                    <p className="text-white text-2xl font-bold">24</p>
                    <p className="text-emerald-400 text-xs">5 in kitchen</p>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">Tables Occupied</p>
                    <p className="text-white text-2xl font-bold">18/25</p>
                    <p className="text-amber-400 text-xs">3 reserved</p>
                  </div>
                </div>
                
                <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-white font-semibold">Live Orders</p>
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">Live</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center text-amber-400 text-sm">#12</div>
                        <div>
                          <p className="text-white text-sm">Table 5 - Dine In</p>
                          <p className="text-gray-500 text-xs">2 items • $42.50</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs rounded-full">Preparing</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 text-sm">#13</div>
                        <div>
                          <p className="text-white text-sm">Takeout - John D.</p>
                          <p className="text-gray-500 text-xs">4 items • $67.00</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold">+23%</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">This week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
