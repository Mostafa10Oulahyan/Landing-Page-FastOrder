import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft,
  Check,
  Sparkles
} from 'lucide-react';

const PricingPage = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];

  const plans = [
    {
      name: t.pricingStarter,
      description: t.pricingStarterDesc,
      price: '$49',
      period: t.pricingMonth,
      features: [
        t.pricingFeature1,
        t.pricingFeature2,
        t.pricingFeature3,
        t.pricingFeature4,
      ],
      cta: t.pricingCta,
      popular: false,
      color: 'gray'
    },
    {
      name: t.pricingPro,
      description: t.pricingProDesc,
      price: '$149',
      period: t.pricingMonth,
      features: [
        t.pricingFeature5,
        t.pricingFeature6,
        t.pricingFeature7,
        t.pricingFeature8,
        t.pricingFeature9,
        t.pricingFeature13,
      ],
      cta: t.pricingCta,
      popular: true,
      color: 'emerald'
    },
    {
      name: t.pricingEnterprise,
      description: t.pricingEnterpriseDesc,
      price: 'Custom',
      period: '',
      features: [
        t.pricingFeature10,
        t.pricingFeature11,
        t.pricingFeature12,
        t.pricingFeature13,
        t.pricingFeature14,
        'Everything in Pro',
      ],
      cta: t.pricingContact,
      popular: false,
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>30-day free trial</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.pricingTitle}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t.pricingSubtitle}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all ${
                plan.popular
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-xl scale-105'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-2 bg-amber-400 text-amber-900 text-sm font-semibold rounded-full shadow-lg">
                    {t.pricingPopular}
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className={`text-xl font-bold mb-2 ${
                  plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'
                }`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${
                  plan.popular ? 'text-emerald-100' : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span className={`text-5xl font-bold ${
                  plan.popular ? 'text-white' : 'text-gray-900 dark:text-white'
                }`}>
                  {plan.price}
                </span>
                <span className={plan.popular ? 'text-emerald-100' : 'text-gray-500 dark:text-gray-400'}>
                  {plan.period}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular 
                        ? 'bg-white/20' 
                        : 'bg-emerald-100 dark:bg-emerald-900/30'
                    }`}>
                      <Check className={`w-3 h-3 ${
                        plan.popular ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                      }`} />
                    </div>
                    <span className={plan.popular ? 'text-emerald-50' : 'text-gray-600 dark:text-gray-300'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                to="/contact"
                className={`block w-full py-4 text-center font-semibold rounded-xl transition-all ${
                  plan.popular
                    ? 'bg-white text-emerald-600 hover:bg-gray-50'
                    : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Teaser */}
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Have questions about pricing?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Check our documentation or contact our sales team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/docs"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              View Documentation
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-6">Trusted by restaurants worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            {['Restaurant A', 'Cafe B', 'Bistro C', 'Diner D', 'Kitchen E'].map((name, i) => (
              <div key={i} className="text-2xl font-bold text-gray-400 dark:text-gray-600">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
