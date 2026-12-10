import styles from "./AboutSection.module.css";
import imageUrl from "../assets/restaurant.jpg";

function AboutSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.visual}>
          <img
            src={imageUrl}
            alt="Mama Put Restaurant"
            className={styles.image}
          />
          <div className={styles.floatingNote}>
            <span className={styles.noteTitle}>Est. 2026</span>
            <span className={styles.noteText}>Authentic Heritage</span>
          </div>
        </div>
        <div className={styles.copy}>
          <span className={`mp-eyebrow ${styles.eyebrow}`}>About MamaPut</span>
          <h2 className={styles.title}>Made with Love. Inspired by Arewa.</h2>
          <p className={styles.paragraph}>
            At MamaPut, we celebrate the sovereign food traditions of Northern
            Nigeria. Born from communal firepots and generation-spanning kitchen
            secrets, we transform ancestral grains, slow-simmered broths, and
            hand-ground spices into a world-class dining experience.
          </p>
          <p className={styles.paragraph}>
            From comforting, velvety tuwo and fragrant miyan kuka to crunchy hot
            masa served fresh off the clay griddle, every bowl is seasoned with
            the unmistakable warmth of Northern hospitality.{" "}
          </p>
          <div className={`mp-section ${styles.values}`}>
            <div className={styles.value}>
              <strong>Farm to Table</strong>
              <span>
                Pure spices sourced directly from Kano and Kaduna mills.
              </span>
            </div>
            <div className={styles.value}>
              <strong>Farm to Table</strong>
              <span>
                Pure spices sourced directly from Kano and Kaduna mills.
              </span>
            </div>
            <div className={styles.value}>
              <strong>Farm to Table</strong>
              <span>
                Pure spices sourced directly from Kano and Kaduna mills.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
