import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { addItem, removeItem } from './redux/slice';
import { fetchProducts } from "./redux/productSlice";
import { type ProductItem } from './redux/types';

const Deals: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.products.items) || [];
  const status = useAppSelector(state => state.products.status);
  const cartItems = useAppSelector(state => state.cart.item);

  const calculateTimeLeft = () => {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const difference = midnight.getTime() - now.getTime();

    if (difference > 0) {
      return {
        hours: Math.floor(difference / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      };
    }
    return { hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [status, dispatch]);

  return (
    <div className="deals-container">
      <header className="deals-header">
        <div>
          <h2 className="section-title">Flash Deals</h2>
          <p className="section-subtitle">Grab them before they are gone!</p>
        </div>
        
        <div className="timer-container">
          <div className="timer-box">{timeLeft.hours.toString().padStart(2, '0')}h</div>
          <div className="timer-box">{timeLeft.minutes.toString().padStart(2, '0')}m</div>
          <div className="timer-box">{timeLeft.seconds.toString().padStart(2, '0')}s</div>
        </div>
      </header>

      <div className="product-grid">
        {status === 'loading' ? (
          <p>Loading the best deals...</p>
        ) : (
          products.slice(0, 4).map((item: ProductItem) => {
            const isInCart = cartItems.some((p) => p.id === item.id);

            return (
              <div key={item.id} className="deal-card">
                <div className="badge">-33% OFF</div>
                <div className="deal-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
                
                <div className="price-tag">
                  <span className="new-price">${item.price}</span>
                  <span className="old-price">${(item.price * 1.5).toFixed(2)}</span>
                </div>

                <div className="stock-container">
                  <div className="stock-text">
                    <span>Stock Left</span>
                    <span>85% Sold</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <button 
                  className={isInCart ? "grab-btn remove" : "grab-btn"}
                  onClick={() => isInCart ? dispatch(removeItem(item)) : dispatch(addItem(item))}
                >
                  {isInCart ? 'Remove from Cart' : 'Grab Deal'}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Deals;