import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { 
  AlertTriangle,
  PackageX,
  Clock,
  BarChart3
} from 'lucide-react';
import useGSAP, { scrollReveal, staggerScrollReveal } from '../../hooks/useGSAP';

const Problems = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];
  
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const problemsRef = useRef(null);

  useGSAP(() => {
    scrollReveal(titleRef.current, { y: 40, start: 'top 85%' });
    scrollReveal(subtitleRef.current, { y: 30, start: 'top 85%' });
    
    const problemCards = problemsRef.current?.children;
    if (problemCards) {
      staggerScrollReveal(problemCards, { stagger: 0.15, start: 'top 75%' });
    }
  }, []);

  const problems = [
    {
      icon: AlertTriangle,
      title: t.problem1Title,
      description: t.problem1Desc,
      color: 'red'
    },
    {
      icon: PackageX,
      title: t.problem2Title,
      description: t.problem2Desc,
      color: 'orange'
    },
    {
      icon: Clock,
      title: t.problem3Title,
      description: t.problem3Desc,
      color: 'amber'
    },
    {
      icon: BarChart3,
      title: t.problem4Title,
      description: t.problem4Desc,
      color: 'purple'
    }
  ];

  const colorClasses = {
    red: {
      bg: 'bg-red-100 dark:bg-red-900/30',
      icon: 'text-red-600 dark:text-red-400',
      border: 'border-red-200 dark:border-red-800'
    },
    orange: {
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      icon: 'text-orange-600 dark:text-orange-400',
      border: 'border-orange-200 dark:border-orange-800'
    },
    amber: {
      bg: 'bg-amber-100 dark:bg-amber-900/30',
      icon: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-200 dark:border-amber-800'
    },
    purple: {
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      icon: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800'
    }
  };

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 ref={titleRef} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 opacity-0">
            {t.problemsTitle}
          </h2>
          <p ref={subtitleRef} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto opacity-0">
            {t.problemsSubtitle}
          </p>
        </div>

        {/* Problems Grid */}
        <div ref={problemsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            const colors = colorClasses[problem.color];
            
            return (
              <div
                key={index}
                className={`p-6 rounded-2xl border ${colors.border} bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 hover:shadow-lg transition-shadow opacity-0`}
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {problem.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Problems;
