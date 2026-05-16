import React from 'react';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  categories: string[];
  currentCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  currentCategory,
  onCategoryChange,
}) => {
  return (
    <div className={styles.filterContainer}>
      <button
        className={`${styles.filterButton} ${currentCategory === null ? styles.active : ''}`}
        onClick={() => onCategoryChange(null)}
      >
        Todos
      </button>
      {categories.map((category) => (
        <button
          key={category}
          className={`${styles.filterButton} ${currentCategory === category ? styles.active : ''}`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};