import styles from "./navbar.module.css";

/**
 * Sticky top navigation bar with brand home anchor and in-page section links.
 */
function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.navbarInner}>
        {/* Brand monogram linking back to the top of the page */}
        <a href="#top" className={styles.navbarBrand}>
          <span className={styles.navbarMonogram}>Aminu Dzara</span>
        </a>

        {/* Primary in-page navigation links */}
        <div className={styles.navbarRight}>
          <ul className={styles.navbarLinks}>
            <li>
              <a href="#selected-work" className={styles.navbarLink}>
                Selected Projects
              </a>
            </li>
            <li>
              <a href="#contact" className={styles.navbarLink}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
