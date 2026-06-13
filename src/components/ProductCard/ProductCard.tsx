import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../utils/formatPrice';
import { useStore } from '../../store/useStore';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // In a real app, toggle favorite state here
  };

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} className={styles.image} />
        <button className={styles.favoriteBtn} onClick={handleFavorite}>
          <Heart size={18} />
        </button>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title} title={product.title}>
          {product.title}
        </h3>
        
        <div className={styles.rating}>
          <Star className={styles.star} size={14} fill="currentColor" />
          <span>{product.rating} ({product.reviewsCount} отзывов)</span>
        </div>
        
        <div className={styles.bottom}>
          <div className={styles.prices}>
            {product.oldPrice && (
              <span className={styles.oldPrice}>{formatPrice(product.oldPrice)}</span>
            )}
            <span className={styles.price}>{formatPrice(product.price)}</span>
          </div>
          
          <button className={styles.addBtn} onClick={handleAdd}>
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </Link>
  );
};
