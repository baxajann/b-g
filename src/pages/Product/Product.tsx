import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ChevronLeft } from 'lucide-react';
import { Header } from '../../components/Header/Header';
import { MOCK_PRODUCTS } from '../../data/mockData';
import { useStore } from '../../store/useStore';
import { formatPrice } from '../../utils/formatPrice';
import styles from './Product.module.css';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addToCart = useStore((state) => state.addToCart);

  const product = MOCK_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div>
        <Header />
        <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
          <h2>Товар не найден</h2>
          <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px' }}>Вернуться на главную</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      
      <main className={`container ${styles.productPage}`}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-secondary)' }}
        >
          <ChevronLeft size={20} />
          Назад
        </button>
        
        <div className={styles.layout}>
          <div className={styles.gallery}>
            <img src={product.image} alt={product.title} className={styles.mainImage} />
          </div>
          
          <div className={styles.info}>
            <h1 className={styles.title}>{product.title}</h1>
            
            <div className={styles.rating}>
              <Star className={styles.star} size={18} fill="currentColor" />
              <span>{product.rating}</span>
              <span>•</span>
              <span>{product.reviewsCount} отзывов</span>
            </div>
            
            <div className={styles.priceCard}>
              <div className={styles.priceLabel}>Цена</div>
              <div className={styles.prices}>
                <span className={styles.currentPrice}>{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <span className={styles.oldPrice}>{formatPrice(product.oldPrice)}</span>
                )}
              </div>
              
              <div className={styles.actions}>
                <button 
                  className={styles.addBtn}
                  onClick={() => addToCart(product)}
                >
                  Добавить в корзину
                </button>
                <button className={styles.buyNowBtn}>Купить в один клик</button>
              </div>
            </div>
            
            <div className={styles.description}>
              <h2 className={styles.descTitle}>Описание</h2>
              <p className={styles.descText}>{product.description}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
