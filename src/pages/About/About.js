import React from 'react';
import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.about}>
      <div className={styles.container}>
        <h1 className={styles.title}>About ShopCart</h1>
        <div className={styles.content}>
          <p className={styles.description}>
            Welcome to ShopCart, your one-stop destination for all your shopping needs. 
            We're committed to providing you with the best products at competitive prices.
          </p>
          
          <div className={styles.features}>
            <h2>Why Choose Us?</h2>
            <div className={styles.featureGrid}>
              <div className={styles.feature}>
                <h3>🛒 Wide Selection</h3>
                <p>Thousands of products across multiple categories</p>
              </div>
              <div className={styles.feature}>
                <h3>🚚 Fast Delivery</h3>
                <p>Quick and reliable shipping to your doorstep</p>
              </div>
              <div className={styles.feature}>
                <h3>💳 Secure Payments</h3>
                <p>Safe and encrypted payment processing</p>
              </div>
              <div className={styles.feature}>
                <h3>📞 24/7 Support</h3>
                <p>Round-the-clock customer service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;