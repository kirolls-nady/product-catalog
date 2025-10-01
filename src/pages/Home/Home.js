import React from 'react';
import ProductList from '../../Components/ProductList/ProductList';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Welcome to ShopCart</h1>
          <p className={styles.heroSubtitle}>Discover amazing products at great prices</p>
          <button className={styles.heroButton}>Shop Now</button>
        </div>
      </section>

      {/* Product List Section */}
      <section className={styles.productsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Featured Products</h2>
          <ProductList />
        </div>
      </section>
    </div>
  );
};

export default Home;