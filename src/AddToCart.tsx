import React from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "./redux/hooks"; // Import our managed hook

const AddToCart: React.FC = () => {
  // Using the managed hook: No need to define (state: RootState) here anymore
  const cartItems = useAppSelector((state) => state.cart.item);

  return (
    <div className="cart">
      <Link to="/cart">
        <div className="cart-icon-wrapper" style={{ position: 'relative', display: 'inline-block' }}>
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUrlvkVh0V2oeCdZzmtg8pEVwMOZgZnp-N_A&s" 
            alt="Cart" 
            style={{ width: '40px', height: '40px' }}
          />
          {/* Only show the badge if there are items in the cart */}
          {cartItems.length > 0 && (
            <span 
              className="cart-count" 
              style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: '#49B725',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 6px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
            >
              {cartItems.length}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
};

export default AddToCart;