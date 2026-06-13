import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingCart } from 'lucide-react';
import { Header } from '../../components/Header/Header';
import { useStore } from '../../store/useStore';
import { formatPrice } from '../../utils/formatPrice';
import styles from './Cart.module.css';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useStore();

  const total = getCartTotal();

  return (
    <div className={styles.cartPage}>
      <Header />
      
      <main className={`container ${styles.cart}`}>
        {cart.length === 0 ? (
          <div className={styles.emptyState}>
            <ShoppingCart size={80} className={styles.emptyIcon} />
            <h2 className={styles.emptyTitle}>В корзине пока нет товаров</h2>
            <p className={styles.emptyDesc}>Начните с главной страницы, чтобы найти нужные товары.</p>
            <Link to="/" className={styles.goHomeBtn}>На главную</Link>
          </div>
        ) : (
          <>
            <h1 className={styles.title}>Корзина</h1>
            
            <div className={styles.layout}>
              <div className={styles.cartList}>
                {cart.map(item => (
                  <div key={item.id} className={styles.cartItem}>
                    <img src={item.image} alt={item.title} className={styles.itemImage} />
                    
                    <div className={styles.itemInfo}>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemCategory}>{item.category}</p>
                    </div>
                    
                    <div className={styles.controls}>
                      <div className={styles.quantityCtrl}>
                        <button 
                          className={styles.qBtn}
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >-</button>
                        <span>{item.quantity}</span>
                        <button 
                          className={styles.qBtn}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >+</button>
                      </div>
                      
                      <div className={styles.itemPrice}>
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      
                      <button 
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div>
                <div className={styles.summary}>
                  <h3 className={styles.summaryTitle}>Ваш заказ</h3>
                  
                  <div className={styles.summaryRow}>
                    <span>Товары, {cart.reduce((a, b) => a + b.quantity, 0)} шт.</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  
                  <div className={styles.summaryRow}>
                    <span>Доставка</span>
                    <span>Бесплатно</span>
                  </div>
                  
                  <div className={styles.summaryTotal}>
                    <span>Итого</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  
                  <button className={styles.checkoutBtn}>Перейти к оформлению</button>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};
