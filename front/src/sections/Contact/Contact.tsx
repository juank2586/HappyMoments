import React from 'react';
import { Button } from '../../components/common/Button';
import styles from './Contact.module.css';

export const Contact: React.FC = () => {
  const handleWhatsApp = () => {
    const phoneNumber = '1234567890';
    const message = 'Hola! Me gustaría conocer más sobre los productos de Gozzo';
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.title}>Hablemos</h2>
        <p className={styles.subtitle}>
          Estamos listos para ayudarte a encontrar el regalo perfecto.
          Escribinos y respondemos rapidísimo.
        </p>

        <div className={styles.info}>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>✉</span>
            <a href="mailto:hola@gozzo.com" className={styles.infoLink}>hola@gozzo.com</a>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>◷</span>
            <span className={styles.infoText}>Lun a Vie: 9am - 7pm</span>
          </div>
        </div>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" />
                <path d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Instagram</h3>
            <p className={styles.cardText}>
              Seguinos en Instagram para ver nuestras últimas creaciones y ofertas especiales
            </p>
            <a
              href="https://instagram.com/gozzo"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              @gozzo
            </a>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.162-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>WhatsApp</h3>
            <p className={styles.cardText}>
              Chateá con nosotros para consultas personalizadas y pedidos
            </p>
            <Button variant="outline" onClick={handleWhatsApp}>
              Escribir por WhatsApp
            </Button>
          </div>
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaText}>
            Tu próximo regalo especial está a un mensaje de distancia
          </p>
        </div>
      </div>
    </section>
  );
};