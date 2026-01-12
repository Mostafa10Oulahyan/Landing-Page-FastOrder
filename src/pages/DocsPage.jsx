import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft,
  Book,
  Settings,
  Rocket,
  ChevronDown,
  ChevronRight,
  Search,
  ExternalLink
} from 'lucide-react';

const DocsPage = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];

  const [openFaq, setOpenFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const guides = [
    {
      icon: Rocket,
      title: t.docsQuickStart,
      description: t.docsQuickStartDesc,
      color: 'emerald',
      articles: ['Account Setup', 'First Login', 'Dashboard Overview', 'Quick Tour']
    },
    {
      icon: Settings,
      title: t.docsInstallation,
      description: t.docsInstallationDesc,
      color: 'blue',
      articles: ['Hardware Requirements', 'Software Installation', 'Network Setup', 'Printer Configuration']
    },
    {
      icon: Book,
      title: t.docsConfig,
      description: t.docsConfigDesc,
      color: 'purple',
      articles: ['General Settings', 'Menu Configuration', 'Tax Setup', 'Payment Methods']
    }
  ];

  const faqs = [
    { question: t.docsFaq1, answer: t.docsFaq1Answer },
    { question: t.docsFaq2, answer: t.docsFaq2Answer },
    { question: t.docsFaq3, answer: t.docsFaq3Answer },
    { question: t.docsFaq4, answer: t.docsFaq4Answer },
  ];

  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
      icon: 'text-emerald-600 dark:text-emerald-400',
      hover: 'hover:border-emerald-300 dark:hover:border-emerald-700'
    },
    blue: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      icon: 'text-blue-600 dark:text-blue-400',
      hover: 'hover:border-blue-300 dark:hover:border-blue-700'
    },
    purple: {
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      icon: 'text-purple-600 dark:text-purple-400',
      hover: 'hover:border-purple-300 dark:hover:border-purple-700'
    }
  };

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
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.docsTitle}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            {t.docsSubtitle}
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Getting Started Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {t.docsGettingStarted}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {guides.map((guide, index) => {
              const Icon = guide.icon;
              const colors = colorClasses[guide.color];
              
              return (
                <div
                  key={index}
                  className={`bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 ${colors.hover} transition-all hover:shadow-lg`}
                >
                  <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {guide.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {guide.description}
                  </p>
                  
                  {/* Articles List */}
                  <ul className="space-y-2">
                    {guide.articles.map((article, i) => (
                      <li key={i}>
                        <a 
                          href="#" 
                          className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                          {article}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* API Documentation Preview */}
        <div className="mb-16 bg-gray-900 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">API Documentation</h2>
              <p className="text-gray-400">Integrate SwipeToEat with your existing systems</p>
            </div>
            <a 
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
            >
              View Full API Docs
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Code Preview */}
          <div className="bg-gray-950 rounded-xl p-6 overflow-x-auto">
            <pre className="text-sm">
              <code className="text-gray-300">
                <span className="text-purple-400">// Get all orders for today</span>{'\n'}
                <span className="text-blue-400">const</span> <span className="text-white">response</span> = <span className="text-blue-400">await</span> <span className="text-yellow-400">fetch</span>(<span className="text-emerald-400">'https://api.swipetoeat.com/v1/orders'</span>, {'{'}{'\n'}
                {'  '}<span className="text-white">headers</span>: {'{'}{'\n'}
                {'    '}<span className="text-emerald-400">'Authorization'</span>: <span className="text-emerald-400">'Bearer YOUR_API_KEY'</span>,{'\n'}
                {'    '}<span className="text-emerald-400">'Content-Type'</span>: <span className="text-emerald-400">'application/json'</span>{'\n'}
                {'  }'}{'\n'}
                {'}'});{'\n'}
                {'\n'}
                <span className="text-blue-400">const</span> <span className="text-white">orders</span> = <span className="text-blue-400">await</span> <span className="text-white">response</span>.<span className="text-yellow-400">json</span>();
              </code>
            </pre>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {t.docsFaq}
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="text-center py-12 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Our support team is here to help you 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-colors"
            >
              Contact Support
            </Link>
            <a
              href="#"
              className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Join Community
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsPage;
