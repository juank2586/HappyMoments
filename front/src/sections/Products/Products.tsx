import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { ProductCard } from '../../components/common/ProductCard';
import { Modal } from '../../components/common/Modal';
import { products } from '../../data/products';
import type { Product } from '../../types';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './Products.module.css';

export const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="products" className={styles.products}>
      <div className={styles.container}>
        <h2 className={styles.title}>Regalos Destacados</h2>
        <p className={styles.subtitle}>
          Cada pieza fue seleccionada para hacer de tu regalo algo verdaderamente especial.
          Desde cajas premium hasta detalles artesanales.
        </p>

        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            480: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          className={styles.swiper}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className={styles.slide}>
              <ProductCard product={product} onClick={handleProductClick} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <Modal isOpen={!!selectedProduct} onClose={handleCloseModal}>
        {selectedProduct && (
          <div className={styles.productDetail}>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className={styles.productImage}
            />
            <h3 id="modal-title" className={styles.productName}>
              {selectedProduct.name}
            </h3>
            <p className={styles.productDescription}>
              {selectedProduct.description}
            </p>
            <span className={styles.productPrice}>
              ${selectedProduct.price.toFixed(2)}
            </span>
            {selectedProduct.category && (
              <span className={styles.productCategory}>
                Categoría: {selectedProduct.category}
              </span>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
};