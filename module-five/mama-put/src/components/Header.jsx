import styles from "./Header.module.css";

function Header() {
  const orderCount = 3;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand */}
        <a className={styles.brand} href="#top">
          <span className={styles.brandName}>MamaPut</span>
          <span className={styles.brandCaption}>Arewa Cuisine</span>
        </a>

        {/* Navigation */}
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#home" className={styles.navLink}>
            Home
          </a>
          <a href="#menu" className={styles.navLink}>
            Our Menu
          </a>
          <a href="#about" className={styles.navLink}>
            About Us
          </a>
          <a href="#experience" className={styles.navLink}>
            Why MamaPut
          </a>
          <a href="#contact" className={styles.navLink}>
            Contact
          </a>
        </nav>

        {/* Header actions */}
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.orderButton} mp-button mp-button-primary`}
            aria-label={`My order, ${orderCount} items`}
          >
            <span>My Order</span>
            <span className={styles.countBadge}>{orderCount}</span>
          </button>

          <button
            type="button"
            className={`mp-button mp-button-primary ${styles.reserveButton}`}
          >
            Reserve Table/Order Now
          </button>

          <button
            type="button"
            className={`mp-button ${styles.accountButton}`}
            aria-label="My account"
          >
            A
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
