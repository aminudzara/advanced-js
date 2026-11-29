import styles from "./footer.module.css";

/**
 * Page footer displaying the dynamic copyright notice and external profile links.
 * Serves as the #contact anchor target from the top navigation bar.
 */
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.footerCopy}>
          &copy; {new Date().getFullYear()} Aminu Ahmadu Dzara personal
          portfolio.
        </p>

        {/* External profile / contact links */}
        <ul className={styles.footerLinks} id="contact">
          <li>
            <a
              href="https://github.com/aminudzara"
              className={styles.footerLink}
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/aminu-dzara"
              className={styles.footerLink}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
