import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { setLanguage } from '../redux/slice/sliceApp';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Globe,
  Utensils
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [productDropdown, setProductDropdown] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const productRef = useRef(null);
  const langRef = useRef(null);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (productRef.current && !productRef.current.contains(event.target)) {
        setProductDropdown(false);
      }
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setProductDropdown(false);
    setIsOpen(false);
  };

  const handleLanguageChange = (langCode) => {
    dispatch(setLanguage(langCode));
    setLangDropdown(false);
  };

  const currentLang = languages.find(l => l.code === language);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg' 
        : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-50 h-50 bg-gradient-to-br  flex items-center justify-center shadow-lg">
            <img src="fa.png" alt="" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Product Dropdown */}
            <div className="relative" ref={productRef}>
              <button
                onClick={() => setProductDropdown(!productDropdown)}
                className="flex items-center gap-1 px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
              >
                {t.product}
                <ChevronDown className={`w-4 h-4 transition-transform ${productDropdown ? 'rotate-180' : ''}`} />
              </button>
              
              {productDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-fadeIn">
                  <button
                    onClick={() => scrollToSection('overview')}
                    className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {t.overview}
                  </button>
                  <button
                    onClick={() => scrollToSection('features')}
                    className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {t.features}
                  </button>
                  <button
                    onClick={() => scrollToSection('solutions')}
                    className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-gray-700 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {t.solutions}
                  </button>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className="px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t.pricing}
            </Link>

            <Link
              to="/docs"
              className="px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t.docs}
            </Link>

            <Link
              to="/contact"
              className="px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              {t.contact}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangDropdown(!langDropdown)}
                className="flex items-center gap-2 px-3 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm">{currentLang?.flag}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langDropdown ? 'rotate-180' : ''}`} />
              </button>
              
              {langDropdown && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-fadeIn">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-4 py-2 flex items-center gap-2 hover:bg-emerald-50 dark:hover:bg-gray-700 transition-colors ${
                        language === lang.code 
                          ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-gray-700' 
                          : 'text-gray-700 dark:text-gray-200'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Get Demo Button */}
            <Link
              to="/demo"
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all"
            >
              {t.getDemo}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-4 animate-fadeIn">
            {/* Product Section */}
            <div className="px-4 py-2">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                {t.product}
              </p>
              <button
                onClick={() => scrollToSection('overview')}
                className="block w-full text-left py-2 text-gray-700 dark:text-gray-200"
              >
                {t.overview}
              </button>
              <button
                onClick={() => scrollToSection('features')}
                className="block w-full text-left py-2 text-gray-700 dark:text-gray-200"
              >
                {t.features}
              </button>
              <button
                onClick={() => scrollToSection('solutions')}
                className="block w-full text-left py-2 text-gray-700 dark:text-gray-200"
              >
                {t.solutions}
              </button>
              <Link
                to="/demo"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 dark:text-gray-200"
              >
                {t.demo}
              </Link>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 my-2"></div>

            {/* Other Links */}
            <div className="px-4">
              <Link
                to="/pricing"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 dark:text-gray-200"
              >
                {t.pricing}
              </Link>
              <Link
                to="/docs"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 dark:text-gray-200"
              >
                {t.docs}
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-700 dark:text-gray-200"
              >
                {t.contact}
              </Link>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 my-2"></div>

            {/* Language Switcher */}
            <div className="px-4 py-2">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                Language
              </p>
              <div className="flex gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      language === lang.code
                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200'
                    }`}
                  >
                    {lang.flag} {lang.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 my-2"></div>

            {/* CTA Button */}
            <div className="px-4 pt-2">
              <Link
                to="/demo"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl"
              >
                {t.getDemo}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
