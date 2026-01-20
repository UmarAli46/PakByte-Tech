import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { addItem, removeItem } from "./redux/slice";
import { fetchProducts } from "./redux/productSlice";
import type { ProductItem } from "./redux/types";

const Product: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.products);
  const cartItems = useAppSelector((state) => state.cart.item);

  useEffect(() => {
    if (items.length === 0 && status === 'idle') dispatch(fetchProducts());
  }, [dispatch, items, status]);

  if (status === 'loading') return <div className="cart-container">Loading products...</div>;

  const filteredItems = categorySlug 
    ? items.filter((product: ProductItem) => {
        const productSlug = product.category.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');
        return productSlug === categorySlug;
      })
    : items;

  return (
    <div className="product-grid">
      {filteredItems.map((product: ProductItem) => {
        const isInCart = cartItems.some((item) => item.id === product.id);
        return (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="current-price">${product.price}</p>
            <button 
              className={isInCart ? "remove-from-cart" : "add-to-cart"} 
              onClick={() => isInCart ? dispatch(removeItem(product)) : dispatch(addItem(product))}
            >
              {isInCart ? 'Remove From Cart' : 'Add To Cart'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Product;