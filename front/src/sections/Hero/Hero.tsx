import React from 'react';
import { Button } from '../../components/common/Button';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const scrollToProducts = () => {
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Regalos que cuentan historias
          </h1>
          <p className={styles.subtitle}>
            En Gozzo transformamos cada ocasión especial en un recuerdo inolvidable.
            Sorpresas únicas, seleccionadas con amor para vos y quienes más importan.
          </p>
          <div className={styles.buttons}>
            <Button variant="primary" onClick={scrollToProducts}>
              Explorar Colección
            </Button>
            <Button variant="outline" onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}>
              Contáctanos
            </Button>
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&h=600&fit=crop"
            alt="Regalos elegantes y especiales"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
};