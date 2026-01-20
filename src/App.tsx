// import { useState } from 'react'
import Header from './Header'
import Product from './Product' 
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './Cart'
import './App.css'
import Home from './Home'
import Categories from './Categories'
import Deals from './Deals'
import Checkout from './CheckOut'

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/Product/:categorySlug" element={<Product />} />
          <Route path="/Categories" element={<Categories />} />
          <Route path="/Deals" element={<Deals />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;