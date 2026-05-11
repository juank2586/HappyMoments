import React from 'react';
import styles from './About.module.css';

export const About: React.FC = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&h=600&fit=crop"
            alt="Detalle de regalo especial"
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>Nuestra Historia</h2>
          <p className={styles.text}>
            <strong>Gozzo</strong> nació con una misión simple: hacer que cada regalo sea especial.
            Somos un emprendimiento apasionado por crear momentos memorables a través de
            detalles únicos y personalizados que reflejan el amor y la gratitud que quieres expresar.
          </p>
          <p className={styles.text}>
            Desde cumpleaños y bodas hasta anniversarios y celebraciones inesperadas, cada regalo
            que elegimos lleva consigo un mensaje de amor, gratitud y celebración. Nos dedicamos
            a ayudarte a encontrar el detalle perfecto que haga brillar a quien más quieres.
          </p>
          <div className={styles.values}>
            <div className={styles.value}>
              <span className={styles.valueIcon}>♥</span>
              <span className={styles.valueText}>Pasión</span>
            </div>
            <div className={styles.value}>
              <span className={styles.valueIcon}>✦</span>
              <span className={styles.valueText}>Creatividad</span>
            </div>
            <div className={styles.value}>
              <span className={styles.valueIcon}>♦</span>
              <span className={styles.valueText}>Atención Personalizada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};