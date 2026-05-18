import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import { ProductCard } from '../../components/common/ProductCard';
import { CategoryFilter } from '../../components/common/CategoryFilter';
import { Modal } from '../../components/common/Modal';
import { useProducts } from '../../hooks/useProducts';
import { productService } from '../../services/productService';
import type { Product } from '../../types';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from './Products.module.css';

export const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const { products, loading, error, hasMore, loadMore, refresh, setCategory, currentCategory } = useProducts({ pageSize: 10 });

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await productService.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Error loading categories:', err);
      }
    };
    loadCategories();
    refresh();
  }, [refresh]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  const handleSlideChange = (swiper: { activeIndex: number; slides: { length: number } }) => {
    const slidesRemaining = swiper.slides.length - swiper.activeIndex - 1;
    if (slidesRemaining <= 4 && hasMore && !loading) {
      loadMore();
    }
  };

  if (error) {
    return (
      <section id="products" className={styles.products}>
        <div className={styles.container}>
          <h2 className={styles.title}>Productos Destacados</h2>
          <p className={styles.error}>Error: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className={styles.products}>
      <div className={styles.container}>
        <h2 className={styles.title}>Productos Destacados</h2>
        <p className={styles.subtitle}>
          Cada pieza fue seleccionada para hacer de tu regalo algo verdaderamente especial.
          Desde cajas premium hasta detalles artesanales.
        </p>

        {categories.length > 0 && (
          <CategoryFilter
            categories={categories}
            currentCategory={currentCategory}
            onCategoryChange={setCategory}
          />
        )}

        <Swiper
          modules={[Navigation, A11y]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          onSlideChange={handleSlideChange}
          breakpoints={{
            360: {
              slidesPerView: 2,
            },
            480: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 5,
            },
          }}
          className={styles.swiper}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className={styles.slide}>
              <ProductCard product={product} onClick={handleProductClick} />
            </SwiperSlide>
          ))}
          {loading && (
            <SwiperSlide className={styles.slide}>
              <div className={styles.loading}>Cargando...</div>
            </SwiperSlide>
          )}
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