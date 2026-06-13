import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';
import styles from './Header.module.css';
import { useStore } from '../../store/useStore';

export const Header: React.FC = () => {
  const cartCount = useStore((state) => state.getCartCount());

  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link to="/" className={styles.logo}>
          <ShoppingBag color="var(--primary)" size={32} />
          Oxus
        </Link>
        
        <button className={styles.catalogBtn}>
          <Menu size={20} />
          Каталог
        </button>
        
        <div className={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Искать товары и категории" 
            className={styles.searchInput} 
          />
          <button className={styles.searchIconBtn}>
            <Search size={18} />
          </button>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.actionBtn}>
            <User size={24} />
            <span>Войти</span>
          </button>
          
          <Link to="/cart" className={styles.actionBtn}>
            <div style={{ position: 'relative' }}>
              <ShoppingBag size={24} />
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </div>
            <span>Корзина</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
