import React from 'react';
import { Flame } from 'lucide-react';
import { Header } from '../../components/Header/Header';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { MOCK_PRODUCTS } from '../../data/mockData';
import styles from './Home.module.css';

export const Home: React.FC = () => {
  return (
    <div className={styles.home}>
      <Header />
      
      <main className="container">
        <section className={styles.banner}>
          <div className={styles.bannerContent}>
            <h1 className={styles.bannerTitle}>Грандиозная распродажа</h1>
            <p className={styles.bannerDesc}>
              Скидки до 70% на электронику, одежду и многое другое. Успейте купить по лучшим ценам!
            </p>
            <button className={styles.bannerBtn}>Смотреть все акции</button>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <Flame color="#ff3b30" />
            Хиты продаж
          </h2>
          <div className={styles.productGrid}>
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
        
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Новинки</h2>
          <div className={styles.productGrid}>
            {MOCK_PRODUCTS.slice().reverse().map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
