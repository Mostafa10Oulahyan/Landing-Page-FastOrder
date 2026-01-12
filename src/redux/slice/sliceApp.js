import { createSlice } from "@reduxjs/toolkit";

// Translations for 3 languages
const translations = {
  en: {
    // Navbar
    logo: "FastOrder",
    product: "Product",
    overview: "Overview",
    features: "Features",
    solutions: "Solutions",
    demo: "Demo",
    pricing: "Pricing",
    docs: "Docs",
    contact: "Contact",
    getDemo: "Get Demo",
    
    // Hero
    heroTitle: "Transform Your Restaurant Operations",
    heroSubtitle: "The all-in-one restaurant management system that streamlines orders, inventory, and customer experience. Join 5,000+ restaurants already saving time and increasing revenue.",
    heroButton: "Request Free Demo",
    heroSecondary: "Watch Video",
    
    // Problems
    problemsTitle: "Challenges Restaurants Face Every Day",
    problemsSubtitle: "Running a restaurant is hard. These problems cost you time, money, and customers.",
    problem1Title: "Order Chaos",
    problem1Desc: "Lost orders, wrong items, and frustrated customers during peak hours.",
    problem2Title: "Inventory Waste",
    problem2Desc: "Food spoilage, stockouts, and no visibility into what's actually in your kitchen.",
    problem3Title: "Slow Service",
    problem3Desc: "Long wait times, inefficient table turnover, and poor customer experience.",
    problem4Title: "No Insights",
    problem4Desc: "Flying blind without data on sales trends, popular items, or staff performance.",
    
    // Solutions
    solutionsTitle: "How FastOrder Transforms Your Business",
    solutionsSubtitle: "We've built a complete solution that addresses every pain point in restaurant management.",
    solutionsStory: "From the moment a customer walks in to the final receipt, FastOrder handles everything. Our integrated platform connects your front-of-house, kitchen, and back-office operations seamlessly.",
    
    // Features
    featuresTitle: "Powerful Features for Modern Restaurants",
    featuresSubtitle: "Everything you need to run a successful restaurant, all in one platform.",
    feature1Title: "Smart POS System",
    feature1Desc: "Intuitive point-of-sale with table management, split bills, and offline mode.",
    feature2Title: "Kitchen Display",
    feature2Desc: "Real-time order tracking with priority queuing and prep time estimates.",
    feature3Title: "Inventory Management",
    feature3Desc: "Automatic stock tracking, low-stock alerts, and supplier integration.",
    feature4Title: "Analytics Dashboard",
    feature4Desc: "Real-time insights on sales, trends, staff performance, and customer behavior.",
    feature5Title: "Online Ordering",
    feature5Desc: "Branded website and app for takeout and delivery orders.",
    feature6Title: "Staff Management",
    feature6Desc: "Scheduling, time tracking, tips distribution, and performance metrics.",
    
    // How It Works
    howTitle: "Get Started in 3 Simple Steps",
    howSubtitle: "We make onboarding fast and painless so you can start seeing results immediately.",
    step1Title: "Schedule Demo",
    step1Desc: "Book a personalized demo with our team to see how FastOrder fits your needs.",
    step2Title: "Easy Setup",
    step2Desc: "Our team handles installation and data migration. You're up in 48 hours.",
    step3Title: "Grow Your Business",
    step3Desc: "Start taking orders, tracking inventory, and watching your revenue grow.",
    
    // CTA
    ctaTitle: "Ready to Transform Your Restaurant?",
    ctaSubtitle: "Join thousands of restaurants already using FastOrder to boost efficiency and revenue.",
    ctaButton: "Request Free Demo",
    ctaNote: "No credit card required • Free 30-day trial • Cancel anytime",
    
    // Footer
    footerDesc: "FastOrder - The complete restaurant management platform trusted by 5,000+ restaurants worldwide.",
    footerProduct: "Product",
    footerCompany: "Company",
    footerSupport: "Support",
    footerAbout: "About Us",
    footerCareers: "Careers",
    footerBlog: "Blog",
    footerHelp: "Help Center",
    footerApi: "API Docs",
    footerStatus: "System Status",
    footerRights: "All rights reserved.",
    
    // Demo Page
    demoTitle: "See FastOrder in Action",
    demoSubtitle: "Explore our powerful dashboard and menu management system.",
    demoDashboard: "Dashboard Overview",
    demoDashboardDesc: "Get a complete view of your restaurant's performance at a glance.",
    demoMenu: "Menu Management",
    demoMenuDesc: "Easily create, edit, and organize your menu items and categories.",
    demoOrders: "Order Management",
    demoOrdersDesc: "Track and manage all orders from dine-in, takeout, and delivery.",
    
    // Pricing Page
    pricingTitle: "Simple, Transparent Pricing",
    pricingSubtitle: "Choose the plan that fits your restaurant. No hidden fees.",
    pricingStarter: "Starter",
    pricingPro: "Professional",
    pricingEnterprise: "Enterprise",
    pricingMonth: "/month",
    pricingPopular: "Most Popular",
    pricingStarterDesc: "Perfect for small cafes and food trucks",
    pricingProDesc: "For growing restaurants with multiple locations",
    pricingEnterpriseDesc: "Custom solutions for large restaurant chains",
    pricingCta: "Get Started",
    pricingContact: "Contact Sales",
    pricingFeature1: "Up to 2 terminals",
    pricingFeature2: "Basic POS features",
    pricingFeature3: "Email support",
    pricingFeature4: "Basic analytics",
    pricingFeature5: "Unlimited terminals",
    pricingFeature6: "Advanced inventory",
    pricingFeature7: "Priority support",
    pricingFeature8: "Full analytics suite",
    pricingFeature9: "Online ordering",
    pricingFeature10: "Custom integrations",
    pricingFeature11: "Dedicated manager",
    pricingFeature12: "SLA guarantee",
    pricingFeature13: "Multi-location",
    pricingFeature14: "API access",
    
    // Docs Page
    docsTitle: "Documentation & Guides",
    docsSubtitle: "Everything you need to get started and make the most of FastOrder.",
    docsGettingStarted: "Getting Started",
    docsQuickStart: "Quick Start Guide",
    docsQuickStartDesc: "Get up and running with FastOrder in under 30 minutes.",
    docsInstallation: "Installation",
    docsInstallationDesc: "Step-by-step hardware setup and software installation guide.",
    docsConfig: "Configuration",
    docsConfigDesc: "Customize FastOrder settings for your restaurant's needs.",
    docsFaq: "Frequently Asked Questions",
    docsFaq1: "How long does setup take?",
    docsFaq1Answer: "Most restaurants are fully operational within 48 hours. Our team handles everything from hardware setup to data migration.",
    docsFaq2: "Can I import my existing menu?",
    docsFaq2Answer: "Yes! We support imports from most popular POS systems and can also help you digitize paper menus.",
    docsFaq3: "Is my data secure?",
    docsFaq3Answer: "Absolutely. We use bank-level encryption and are PCI-DSS compliant. Your data is backed up daily to multiple secure locations.",
    docsFaq4: "What hardware do I need?",
    docsFaq4Answer: "FastOrder works on iPads, Android tablets, and our custom terminals. We also support most existing receipt printers and card readers.",
    
    // Contact Page
    contactTitle: "Get in Touch",
    contactSubtitle: "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    contactName: "Restaurant Name",
    contactEmail: "Email Address",
    contactPhone: "Phone Number",
    contactMessage: "Message",
    contactSubmit: "Send Message",
    contactInfo: "Contact Information",
    contactAddress: "No location",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Phone",
    contactHours: "Business Hours",
    contactHoursValue: "Monday - Friday: 9am - 6pm PST",
  },
  fr: {
    // Navbar
    logo: "FastOrder",
    product: "Produit",
    overview: "Aperçu",
    features: "Fonctionnalités",
    solutions: "Solutions",
    demo: "Démo",
    pricing: "Tarifs",
    docs: "Documentation",
    contact: "Contact",
    getDemo: "Obtenir Démo",
    
    // Hero
    heroTitle: "Transformez Vos Opérations de Restaurant",
    heroSubtitle: "Le système de gestion de restaurant tout-en-un qui rationalise les commandes, l'inventaire et l'expérience client. Rejoignez plus de 5 000 restaurants qui gagnent du temps et augmentent leurs revenus.",
    heroButton: "Demander une Démo Gratuite",
    heroSecondary: "Voir la Vidéo",
    
    // Problems
    problemsTitle: "Les Défis Quotidiens des Restaurants",
    problemsSubtitle: "Gérer un restaurant est difficile. Ces problèmes vous coûtent du temps, de l'argent et des clients.",
    problem1Title: "Chaos des Commandes",
    problem1Desc: "Commandes perdues, articles incorrects et clients frustrés pendant les heures de pointe.",
    problem2Title: "Gaspillage d'Inventaire",
    problem2Desc: "Gaspillage alimentaire, ruptures de stock et manque de visibilité sur ce qui se trouve dans votre cuisine.",
    problem3Title: "Service Lent",
    problem3Desc: "Longs temps d'attente, rotation inefficace des tables et mauvaise expérience client.",
    problem4Title: "Pas d'Analyses",
    problem4Desc: "Naviguer à l'aveugle sans données sur les tendances de ventes, les articles populaires ou la performance du personnel.",
    
    // Solutions
    solutionsTitle: "Comment FastOrder Transforme Votre Entreprise",
    solutionsSubtitle: "Nous avons construit une solution complète qui répond à chaque problème de gestion de restaurant.",
    solutionsStory: "Du moment où un client entre jusqu'au reçu final, FastOrder gère tout. Notre plateforme intégrée connecte harmonieusement vos opérations de salle, cuisine et back-office.",
    
    // Features
    featuresTitle: "Fonctionnalités Puissantes pour les Restaurants Modernes",
    featuresSubtitle: "Tout ce dont vous avez besoin pour gérer un restaurant prospère, sur une seule plateforme.",
    feature1Title: "Système POS Intelligent",
    feature1Desc: "Point de vente intuitif avec gestion des tables, division des factures et mode hors ligne.",
    feature2Title: "Écran Cuisine",
    feature2Desc: "Suivi des commandes en temps réel avec file d'attente prioritaire et estimations de temps de préparation.",
    feature3Title: "Gestion des Stocks",
    feature3Desc: "Suivi automatique des stocks, alertes de stock bas et intégration fournisseurs.",
    feature4Title: "Tableau de Bord Analytique",
    feature4Desc: "Analyses en temps réel sur les ventes, tendances, performance du personnel et comportement client.",
    feature5Title: "Commande en Ligne",
    feature5Desc: "Site web et application personnalisés pour les commandes à emporter et en livraison.",
    feature6Title: "Gestion du Personnel",
    feature6Desc: "Planification, suivi du temps, distribution des pourboires et métriques de performance.",
    
    // How It Works
    howTitle: "Commencez en 3 Étapes Simples",
    howSubtitle: "Nous rendons l'intégration rapide et sans douleur pour que vous puissiez voir des résultats immédiatement.",
    step1Title: "Planifier une Démo",
    step1Desc: "Réservez une démo personnalisée avec notre équipe pour voir comment FastOrder répond à vos besoins.",
    step2Title: "Installation Facile",
    step2Desc: "Notre équipe gère l'installation et la migration des données. Vous êtes opérationnel en 48 heures.",
    step3Title: "Développez Votre Entreprise",
    step3Desc: "Commencez à prendre des commandes, suivre l'inventaire et regarder vos revenus croître.",
    
    // CTA
    ctaTitle: "Prêt à Transformer Votre Restaurant?",
    ctaSubtitle: "Rejoignez des milliers de restaurants utilisant déjà FastOrder pour améliorer efficacité et revenus.",
    ctaButton: "Demander une Démo Gratuite",
    ctaNote: "Pas de carte de crédit requise • Essai gratuit de 30 jours • Annulez à tout moment",
    
    // Footer
    footerDesc: "FastOrder - La plateforme complète de gestion de restaurant approuvée par plus de 5 000 restaurants dans le monde.",
    footerProduct: "Produit",
    footerCompany: "Entreprise",
    footerSupport: "Support",
    footerAbout: "À Propos",
    footerCareers: "Carrières",
    footerBlog: "Blog",
    footerHelp: "Centre d'Aide",
    footerApi: "Documentation API",
    footerStatus: "État du Système",
    footerRights: "Tous droits réservés.",
    
    // Demo Page
    demoTitle: "Voyez FastOrder en Action",
    demoSubtitle: "Explorez notre puissant tableau de bord et système de gestion de menu.",
    demoDashboard: "Aperçu du Tableau de Bord",
    demoDashboardDesc: "Obtenez une vue complète de la performance de votre restaurant en un coup d'œil.",
    demoMenu: "Gestion du Menu",
    demoMenuDesc: "Créez, modifiez et organisez facilement vos articles et catégories de menu.",
    demoOrders: "Gestion des Commandes",
    demoOrdersDesc: "Suivez et gérez toutes les commandes sur place, à emporter et en livraison.",
    
    // Pricing Page
    pricingTitle: "Tarification Simple et Transparente",
    pricingSubtitle: "Choisissez le plan adapté à votre restaurant. Pas de frais cachés.",
    pricingStarter: "Débutant",
    pricingPro: "Professionnel",
    pricingEnterprise: "Entreprise",
    pricingMonth: "/mois",
    pricingPopular: "Le Plus Populaire",
    pricingStarterDesc: "Parfait pour les petits cafés et food trucks",
    pricingProDesc: "Pour les restaurants en croissance avec plusieurs emplacements",
    pricingEnterpriseDesc: "Solutions personnalisées pour les grandes chaînes de restaurants",
    pricingCta: "Commencer",
    pricingContact: "Contacter les Ventes",
    pricingFeature1: "Jusqu'à 2 terminaux",
    pricingFeature2: "Fonctionnalités POS de base",
    pricingFeature3: "Support par email",
    pricingFeature4: "Analyses de base",
    pricingFeature5: "Terminaux illimités",
    pricingFeature6: "Inventaire avancé",
    pricingFeature7: "Support prioritaire",
    pricingFeature8: "Suite analytique complète",
    pricingFeature9: "Commande en ligne",
    pricingFeature10: "Intégrations personnalisées",
    pricingFeature11: "Gestionnaire dédié",
    pricingFeature12: "Garantie SLA",
    pricingFeature13: "Multi-emplacements",
    pricingFeature14: "Accès API",
    
    // Docs Page
    docsTitle: "Documentation & Guides",
    docsSubtitle: "Tout ce dont vous avez besoin pour commencer et tirer le meilleur parti de FastOrder.",
    docsGettingStarted: "Premiers Pas",
    docsQuickStart: "Guide de Démarrage Rapide",
    docsQuickStartDesc: "Soyez opérationnel avec FastOrder en moins de 30 minutes.",
    docsInstallation: "Installation",
    docsInstallationDesc: "Guide étape par étape pour la configuration matérielle et l'installation logicielle.",
    docsConfig: "Configuration",
    docsConfigDesc: "Personnalisez les paramètres FastOrder pour les besoins de votre restaurant.",
    docsFaq: "Questions Fréquemment Posées",
    docsFaq1: "Combien de temps dure l'installation?",
    docsFaq1Answer: "La plupart des restaurants sont pleinement opérationnels en 48 heures. Notre équipe gère tout, de la configuration matérielle à la migration des données.",
    docsFaq2: "Puis-je importer mon menu existant?",
    docsFaq2Answer: "Oui! Nous supportons les imports de la plupart des systèmes POS populaires et pouvons aussi vous aider à numériser les menus papier.",
    docsFaq3: "Mes données sont-elles sécurisées?",
    docsFaq3Answer: "Absolument. Nous utilisons un cryptage de niveau bancaire et sommes conformes PCI-DSS. Vos données sont sauvegardées quotidiennement dans plusieurs emplacements sécurisés.",
    docsFaq4: "De quel matériel ai-je besoin?",
    docsFaq4Answer: "FastOrder fonctionne sur iPads, tablettes Android et nos terminaux personnalisés. Nous supportons aussi la plupart des imprimantes de reçus et lecteurs de cartes existants.",
    
    // Contact Page
    contactTitle: "Contactez-Nous",
    contactSubtitle: "Des questions? Nous serions ravis de vous entendre. Envoyez-nous un message et nous vous répondrons dès que possible.",
    contactName: "Nom du Restaurant",
    contactEmail: "Adresse Email",
    contactPhone: "Numéro de Téléphone",
    contactMessage: "Message",
    contactSubmit: "Envoyer le Message",
    contactInfo: "Informations de Contact",
    contactAddress: "No location",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Téléphone",
    contactHours: "Heures d'Ouverture",
    contactHoursValue: "Lundi - Vendredi: 9h - 18h PST",
  }
};

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') return false;
  
  const savedMode = localStorage.getItem('darkMode');
  if (savedMode !== null) {
    return savedMode === 'true';
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const initialState = {
  language: "en",
  darkMode: getInitialDarkMode(),
  translations: translations,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      if (typeof window !== 'undefined') {
        localStorage.setItem('darkMode', state.darkMode.toString());
      }
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
  }
});

export const { setLanguage, toggleDarkMode, setDarkMode } = appSlice.actions;
export default appSlice.reducer;
