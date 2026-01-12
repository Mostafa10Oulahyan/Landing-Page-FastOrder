import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Utensils, 
  Twitter, 
  Linkedin, 
  Github, 
  Instagram 
} from 'lucide-react';

const Footer = () => {
  const { language, translations } = useSelector((state) => state.SliceApp);
  const t = translations[language];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-0">
            <Link to="/" className="inline-block group">
              <div className="w-20 h-20 flex items-center justify-center">
                <img src="fa.png" alt="FastOrder Logo" className="w-full h-full object-contain" />
             </div>
            </Link>
            <p className="text-gray-400 leading-relaxed">{t.footerDesc}</p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 hover:bg-emerald-600 rounded-lg transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-emerald-600 rounded-lg transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-emerald-600 rounded-lg transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-emerald-600 rounded-lg transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footerProduct}</h4>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('overview')} className="hover:text-emerald-400 transition-colors">
                  {t.overview}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('features')} className="hover:text-emerald-400 transition-colors">
                  {t.features}
                </button>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-emerald-400 transition-colors">{t.pricing}</Link>
              </li>
              <li>
                <Link to="/demo" className="hover:text-emerald-400 transition-colors">{t.demo}</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footerCompany}</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-emerald-400 transition-colors">{t.footerAbout}</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition-colors">{t.footerCareers}</a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition-colors">{t.footerBlog}</a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">{t.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footerSupport}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/docs" className="hover:text-emerald-400 transition-colors">{t.footerHelp}</Link>
              </li>
              <li>
                <Link to="/docs" className="hover:text-emerald-400 transition-colors">{t.footerApi}</Link>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400 transition-colors">{t.footerStatus}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {t.logo}. {t.footerRights}
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookiess</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
