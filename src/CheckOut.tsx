import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from './redux/hooks';
import { clearAllItems } from './redux/slice';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';

const Checkout: React.FC = () => {
  const cartItems = useAppSelector((state) => state.cart.item);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare data for the email template
    const templateParams = {
      user_name: userData.name,
      user_email: userData.email,
      user_phone: userData.phone,
      user_address: userData.address,
      order_details: cartItems.map(item => `${item.title} (x${item.quantity || 1}) - $${item.price}`).join('\n'),
      total_amount: totalPrice.toFixed(2)
    };

    // Replace ServiceID, TemplateID, and Public Key with your EmailJS credentials
    emailjs.send('service_1vcin0p', 'template_nw0s9ij', templateParams, 'fHkHDVpfmMH9MDvDC')
      .then(() => {
        alert("Order sent to email successfully!");
        dispatch(clearAllItems());
        navigate('/');
      }, (error) => {
        alert("Failed to send order. Please try again.");
        console.log(error.text);
      });
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Checkout Information</h2>
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Full Name" 
          required 
          className="cart-item input" 
          onChange={(e) => setUserData({...userData, name: e.target.value})} 
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          required 
          className="cart-item input" 
          onChange={(e) => setUserData({...userData, email: e.target.value})} 
        />
        <input 
          type="tel" 
          placeholder="Phone Number" 
          required 
          className="cart-item input" 
          onChange={(e) => setUserData({...userData, phone: e.target.value})} 
        />
        <textarea 
          placeholder="Shipping Address" 
          required 
          className="cart-item input" 
          style={{ height: '100px' }}
          onChange={(e) => setUserData({...userData, address: e.target.value})} 
        ></textarea>
        
        <div className="cart-footer">
          <h3>Total to Pay: ${totalPrice.toFixed(2)}</h3>
          <button type="submit" className="btn" style={{ background: '#49B725', float: 'none', width: '100%' }}>
            Confirm and Send Order
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;