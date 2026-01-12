import Hero from '../components/sections/Hero';
import Problems from '../components/sections/Problems';
import Solutions from '../components/sections/Solutions';
import Features from '../components/sections/Features';
import HowItWorks from '../components/sections/HowItWorks';
import CTA from '../components/sections/CTA';

const HomePage = () => {
  return (
    <main>
      <Hero />
      <Problems />
      <HowItWorks />
      <Features />
      <Solutions />
      <CTA />
    </main>
  );
};

export default HomePage;
