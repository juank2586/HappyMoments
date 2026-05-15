import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollToSection = (sectionId: string) => {
  const location = useLocation();

  useEffect(() => {
    const scrollToSection = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

    setTimeout(scrollToSection, 100);
  }, [location.pathname, sectionId]);
};