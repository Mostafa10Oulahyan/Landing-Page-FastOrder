import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { 
  Calendar,
  Settings,
  Rocket
} from 'lucide-react';
import useGSAP, { scrollReveal, sequentialSteps, progressLine } from '../../hooks/useGSAP';

const HowItWorks = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const stepsRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(() => {
    // Title and subtitle
    scrollReveal(titleRef.current, { y: 40, start: 'top 85%' });
    scrollReveal(subtitleRef.current, { y: 30, start: 'top 85%' });
    
    // Progress line animation
    progressLine(lineRef.current, { start: 'top 65%' });
    
    // Sequential steps animation
    const stepElements = stepsRef.current?.children;
    if (stepElements) {
      sequentialSteps(stepElements, { stagger: 0.3, start: 'top 70%' });
    }
  }, []);

  const steps = [
    {
      number: '01',
      icon: Calendar,
      title: t.step1Title,
      description: t.step1Desc,
      color: 'emerald'
    },
    {
      number: '02',
      icon: Settings,
      title: t.step2Title,
      description: t.step2Desc,
      color: 'blue'
    },
    {
      number: '03',
      icon: Rocket,
      title: t.step3Title,
      description: t.step3Desc,
      color: 'purple'
    }
  ];

  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-500',
      light: 'bg-emerald-100 dark:bg-emerald-900/30',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-500'
    },
    blue: {
      bg: 'bg-blue-500',
      light: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-500'
    },
    purple: {
      bg: 'bg-purple-500',
      light: 'bg-purple-100 dark:bg-purple-900/30',
      text: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-500'
    }
  };

  return (
    <section ref={sectionRef} id="overview" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 opacity-0">
            {t.howTitle}
          </h2>
          <p ref={subtitleRef} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto opacity-0">
            {t.howSubtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div ref={lineRef} className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 transform -translate-y-1/2"></div>
          
          <div ref={stepsRef} className="grid lg:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = colorClasses[step.color];
              
              return (
                <div key={index} className="relative opacity-0">
                  {/* Step Card */}
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-xl transition-shadow relative z-10">
                    {/* Step Number */}
                    <div className={`absolute -top-4 left-8 px-4 py-2 ${colors.bg} rounded-lg`}>
                      <span className="text-white font-bold text-sm">{step.number}</span>
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-16 h-16 ${colors.light} rounded-xl flex items-center justify-center mb-6 mt-4`}>
                      <Icon className={`w-8 h-8 ${colors.text}`} />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Connection Dot - Desktop */}
                  <div className={`hidden lg:block absolute top-1/2 left-1/2 w-6 h-6 ${colors.bg} rounded-full border-4 border-white dark:border-gray-900 transform -translate-x-1/2 -translate-y-1/2 z-20`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
