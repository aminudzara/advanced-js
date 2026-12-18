import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div>
            <h2 className={styles.brandName}>MamaPut</h2>
            <p className={styles.brandCaption}>Arewa Cuisine</p>
            <p className={styles.brandText}>
              Elevating the regal hospitality, deep-rooted flavors, and
              artisanal heritage of Northern Nigeria to the global culinary
              stage.
            </p>
          </div>

          <div>
            <h3 className={styles.columnTitle}>Gastronomy</h3>
            <div className={styles.linkList}>
              <a href="#menu" className={styles.link}>
                Tasting Menus
              </a>
              <a href="#menu" className={styles.link}>
                Arewa Specialties
              </a>
              <a href="#menu" className={styles.link}>
                Artisanal Drinks &amp; Zobo
              </a>
              <a href="#contact" className={styles.link}>
                Private Feasts
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.columnTitle}>Sanctuary &amp; Hours</h3>
            <div className={styles.linkList}>
              <p className={styles.brandText}>
                <strong>Monday &mdash; Friday:</strong>
                <br />
                12:00 PM &ndash; 10:30 PM
              </p>
              <p className={styles.brandText}>
                <strong>Saturday &mdash; Sunday:</strong>
                <br />
                1:00 PM &ndash; 11:30 PM
              </p>
              <p className={styles.brandText}>
                <strong>Mondays: Dedicated to Culinary Prep</strong>
              </p>
            </div>
          </div>

          <div>
            <h3 className={styles.columnTitle}>Address</h3>
            <div className={styles.linkList}>
              <p className={styles.brandText}>
                Plot 123, Ahmadu Bello Way
                <br />
                Mubi, Adamawa State
              </p>
              <p className={styles.brandText}>
                Inquiries &amp; Bookings:
                <br />
                <a
                  href="mailto:concierge@mamaput.com.ng"
                  className={styles.link}
                >
                  <strong>concierge@mamaput.com.ng</strong>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            &copy; {new Date().getFullYear()} MamaPut. All rights reserved.
          </span>
          <div className={styles.legal}>
            <a href="#privacy-policy" className={styles.link}>
              Privacy Policy
            </a>
            <a href="#terms-of-service" className={styles.link}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
