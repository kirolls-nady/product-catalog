import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './ProductDetails.module.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        
        if (!response.ok) {
          throw new Error('Product not found');
        }
        
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    alert(`Added ${product.title} to cart!`);
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>Error: {error}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.error}>
        <p>Product not found</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  return (
    <div className={styles.productDetails}>
      <div className={styles.container}>
        <button className={styles.backButton} onClick={handleBack}>
          ← Back to Products
        </button>
        
        <div className={styles.productContent}>
          <div className={styles.imageSection}>
            <img 
              src={product.image} 
              alt={product.title}
              className={styles.productImage}
            />
          </div>
          
          <div className={styles.infoSection}>
            <h1 className={styles.productTitle}>{product.title}</h1>
            <p className={styles.productCategory}>{product.category}</p>
            <p className={styles.productPrice}>${product.price}</p>
            <p className={styles.productDescription}>{product.description}</p>
            
            <div className={styles.rating}>
              <span className={styles.ratingStars}>
                {'★'.repeat(Math.round(product.rating?.rate || 0))}
                {'☆'.repeat(5 - Math.round(product.rating?.rate || 0))}
              </span>
              <span className={styles.ratingCount}>
                ({product.rating?.count || 0} reviews)
              </span>
            </div>
            
            <button 
              className={styles.addToCartBtn}
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;