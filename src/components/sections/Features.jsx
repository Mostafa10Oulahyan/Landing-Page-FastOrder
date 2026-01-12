import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { 
  CreditCard,
  Monitor,
  Package,
  BarChart3,
  Globe,
  Users
} from 'lucide-react';
import useGSAP, { scrollReveal, staggerScrollReveal } from '../../hooks/useGSAP';

const Features = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef(null);

  useGSAP(() => {
    // Title animation
    scrollReveal(titleRef.current, { y: 40, start: 'top 85%' });
    
    // Subtitle animation
    scrollReveal(subtitleRef.current, { y: 30, start: 'top 85%' });
    
    // Cards stagger animation
    const cards = cardsRef.current?.children;
    if (cards) {
      staggerScrollReveal(cards, { 
        y: 50, 
        stagger: 0.15,
        start: 'top 75%'
      });
    }
  }, []);

  const features = [
    {
      icon: CreditCard,
      title: t.feature1Title,
      description: t.feature1Desc,
      color: 'emerald'
    },
    {
      icon: Monitor,
      title: t.feature2Title,
      description: t.feature2Desc,
      color: 'blue'
    },
    {
      icon: Package,
      title: t.feature3Title,
      description: t.feature3Desc,
      color: 'purple'
    },
    {
      icon: BarChart3,
      title: t.feature4Title,
      description: t.feature4Desc,
      color: 'orange'
    },
    {
      icon: Globe,
      title: t.feature5Title,
      description: t.feature5Desc,
      color: 'teal'
    },
    {
      icon: Users,
      title: t.feature6Title,
      description: t.feature6Desc,
      color: 'pink'
    }
  ];

  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      icon: 'text-emerald-600 dark:text-emerald-400',
      gradient: 'from-emerald-500 to-teal-500'
    },
    blue: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      icon: 'text-blue-600 dark:text-blue-400',
      gradient: 'from-blue-500 to-indigo-500'
    },
    purple: {
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      icon: 'text-purple-600 dark:text-purple-400',
      gradient: 'from-purple-500 to-pink-500'
    },
    orange: {
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      icon: 'text-orange-600 dark:text-orange-400',
      gradient: 'from-orange-500 to-amber-500'
    },
    teal: {
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      icon: 'text-teal-600 dark:text-teal-400',
      gradient: 'from-teal-500 to-cyan-500'
    },
    pink: {
      bg: 'bg-pink-100 dark:bg-pink-900/30',
      icon: 'text-pink-600 dark:text-pink-400',
      gradient: 'from-pink-500 to-rose-500'
    }
  };

  return (
    <section ref={sectionRef} id="features" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 opacity-0">
            {t.featuresTitle}
          </h2>
          <p ref={subtitleRef} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto opacity-0">
            {t.featuresSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = colorClasses[feature.color];
            
            return (
              <div
                key={index}
                className="group p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:border-transparent hover:scale-105 transition-all duration-300 opacity-0"
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
