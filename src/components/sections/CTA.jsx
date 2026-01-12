import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import useGSAP, { scrollReveal, pulseAnimation } from '../../hooks/useGSAP';

const CTA = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const iconRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);
  const noteRef = useRef(null);

  useGSAP(() => {
    scrollReveal(iconRef.current, { scale: 0.5, start: 'top 80%' });
    scrollReveal(titleRef.current, { y: 40, start: 'top 80%' });
    scrollReveal(subtitleRef.current, { y: 30, start: 'top 80%' });
    scrollReveal(primaryBtnRef.current, { y: 30, start: 'top 80%' });
    scrollReveal(secondaryBtnRef.current, { y: 30, start: 'top 80%' });
    scrollReveal(noteRef.current, { y: 20, start: 'top 80%' });
    
    // Pulse the primary button for attention
    pulseAnimation(primaryBtnRef.current);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div ref={iconRef} className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-8 opacity-0">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        
        <h2 ref={titleRef} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 opacity-0">
          {t.ctaTitle}
        </h2>
        
        <p ref={subtitleRef} className="text-lg sm:text-xl text-emerald-100 mb-10 max-w-2xl mx-auto opacity-0">
          {t.ctaSubtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            ref={primaryBtnRef}
            to="/demo"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-700 font-semibold rounded-xl shadow-lg hover:bg-gray-50 transition-all group opacity-0"
          >
            {t.ctaButton}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            ref={secondaryBtnRef}
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/10 transition-all opacity-0"
          >
            {t.contact}
          </Link>
        </div>
        
        <p ref={noteRef} className="text-sm text-emerald-200 opacity-0">
          {t.ctaNote}
        </p>
      </div>
    </section>
  );
};

export default CTA;
