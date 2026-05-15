import { useLocation } from 'react-router-dom';
import { Hero } from '../../sections/Hero';
import { About } from '../../sections/About';
import { Products } from '../../sections/Products';
import { Contact } from '../../sections/Contact';
import { useScrollToSection } from '../../hooks/useScrollToSection';

const ROUTE_SECTIONS: Record<string, string> = {
  '/': 'hero',
  '/about': 'about',
  '/products': 'products',
  '/contact': 'contact',
};

export const Home: React.FC = () => {
  const location = useLocation();
  const sectionId = ROUTE_SECTIONS[location.pathname] || 'hero';
  
  useScrollToSection(sectionId);

  return (
    <>
      <Hero />
      <About />
      <Products />
      <Contact />
    </>
  );
};