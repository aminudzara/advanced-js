import styles from "./hero.module.css";

/**
 * Above-the-fold introductory section highlighting focus areas
 * with a primary call-to-action scrolling to the project showcase.
 */
function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <h1 className={styles.heroTitle}>
          Software Engineering & Data Analytics
        </h1>
        <p className={styles.heroSubtitle}>
          Specializing in foundational web technologies, modern responsive
          architecture, and clear data products. Designing digital products
          focused on clarity, speed, and clean code.
        </p>
        {/* Scrolls smoothly to the selected projects section */}
        <a href="#selected-work" className={styles.heroCta}>
          View Selected Projects
        </a>
      </div>
    </section>
  );
}

export default Hero;
