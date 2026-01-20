import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";
import type { ProductItem } from "./redux/types";

const Cart: React.FC = () => {
  const cartSelector = useAppSelector((state) => state.cart.item);
  const [cartItems, setCartItems] = useState<ProductItem[]>(cartSelector);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector]);

  const manageQuantity = (id: number, quantity: string) => {
    let qty = parseInt(quantity) > 1 ? parseInt(quantity) : 1;
    const updatedItems = cartItems.map(item => item.id === id ? { ...item, quantity: qty } : item);
    setCartItems(updatedItems);
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
      </div>

      {cartItems.length > 0 ? (
        <div className="cart-content">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <p>{item.title}</p>
              <span>${item.price.toFixed(2)}</span>
              <input 
                type="number" 
                min="1" 
                value={item.quantity || 1} 
                onChange={(e) => manageQuantity(item.id, e.target.value)} 
              />
              <button className="remove" onClick={() => dispatch(removeItem(item))}>
                Remove
              </button>
            </div>
          ))}

          <div className="cart-footer">
            <h3>Total Amount: ${totalPrice.toFixed(2)}</h3>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn" onClick={() => navigate("/Product")}>Continue Shopping</button>
              <button className="btn" style={{ background: '#49B725' }} onClick={() => {
                // dispatch(clearAllItems());
                navigate("/checkout");
                // alert("Order Placed Successfully!");
              }}>Place Order</button>
            </div>
          </div>
        </div>
      ) : (
        <div  style={{ textAlign: 'center', padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <h3>Your cart is empty</h3>
          <button className="btn" onClick={() => navigate("/Product")}>Go to Shop</button>
        </div>
      )}
    </div>
  );
};

export default Cart;