import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { 
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import useGSAP, { scrollReveal, staggerScrollReveal } from '../../hooks/useGSAP';

const Solutions = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subtitle1Ref = useRef(null);
  const subtitle2Ref = useRef(null);
  const benefitsRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    // Content animations
    scrollReveal(badgeRef.current, { x: -30, start: 'top 80%' });
    scrollReveal(titleRef.current, { y: 40, start: 'top 80%' });
    scrollReveal(subtitle1Ref.current, { y: 30, start: 'top 80%' });
    scrollReveal(subtitle2Ref.current, { y: 30, start: 'top 80%' });
    
    // Benefits stagger
    const benefitItems = benefitsRef.current?.children;
    if (benefitItems) {
      staggerScrollReveal(benefitItems, { stagger: 0.1, start: 'top 75%' });
    }
    
    scrollReveal(ctaRef.current, { y: 30, start: 'top 75%' });
    scrollReveal(imageRef.current, { x: 50, start: 'top 75%', scale: 0.95 });
  }, []);

  const benefits = [
    "Reduce order errors by 95%",
    "Cut food waste by 30%",
    "Increase table turnover by 25%",
    "Real-time analytics & insights",
    "Seamless multi-location management",
    "24/7 customer support"
  ];

  return (
    <section id="solutions" className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium mb-6 opacity-0">
              <Sparkles className="w-4 h-4" />
              <span>The Solution</span>
            </div>
            
            <h2 ref={titleRef} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 opacity-0">
              {t.solutionsTitle}
            </h2>
            
            <p ref={subtitle1Ref} className="text-lg text-gray-600 dark:text-gray-400 mb-6 opacity-0">
              {t.solutionsSubtitle}
            </p>
            
            <p ref={subtitle2Ref} className="text-gray-600 dark:text-gray-400 mb-8 opacity-0">
              {t.solutionsStory}
            </p>
            
            {/* Benefits List */}
            <div ref={benefitsRef} className="grid sm:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 opacity-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
            
            <button ref={ctaRef} className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-semibold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors group opacity-0">
              Learn More
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          {/* Visual */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
              {/* Before/After Comparison */}
              <div className="space-y-6">
                {/* Before */}
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-800">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                      <span className="text-red-600 dark:text-red-400 font-bold text-sm">✗</span>
                    </div>
                    <span className="font-semibold text-red-700 dark:text-red-400">Before FastOrder</span>
                  </div>
                  <ul className="space-y-2 text-sm text-red-700 dark:text-red-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                      Paper tickets getting lost
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                      Manual inventory counting
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                      No sales visibility
                    </li>
                  </ul>
                </div>
                
                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-emerald-600 dark:text-emerald-400 rotate-90" />
                  </div>
                </div>
                
                {/* After */}
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">After FastOrder</span>
                  </div>
                  <ul className="space-y-2 text-sm text-emerald-700 dark:text-emerald-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Digital orders, zero errors
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Automatic stock tracking
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Real-time analytics
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-emerald-200 to-teal-200 dark:from-emerald-900/50 dark:to-teal-900/50 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
