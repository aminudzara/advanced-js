import styles from "./Hero.module.css";
import StatsContainer from "./StatsContainer";
import heroImage from "../assets/hero-image.jpg";

function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.inner}>
        {/* Hero text */}
        <div className={styles.copy}>
          <h1 className={styles.title}>
            The taste of home,{" "}
            <span className={styles.titleEmphasis}>served fresh.</span>
          </h1>

          <p className={styles.description}>
            Discover the rich, time-honoured flavours of Northern Nigeria.
            Traditional slow-simmered delicacies, aromatic yaji spice blends,
            and comforting swallows freshly prepared and served with ancestral
            warmth.
          </p>

          {/* Call-to-action buttons */}
          <div className={styles.buttons}>
            <a href="#menu" className="mp-button mp-button-primary">
              Explore Our Menu
            </a>

            <a href="#about" className="mp-button mp-button-secondary">
              Discover Our Story
            </a>
          </div>

          {/* Statistics */}
          <StatsContainer />
        </div>

        {/* Hero image */}
        <div className={styles.visual}>
          <div className={styles.imageFrame}>
            <span className={styles.badge}>Chef's Choice • Signature Dish</span>
            <img
              src={heroImage}
              className={styles.image}
              alt="Tuwo Shinkafa served with Miyan Taushe"
            />

            <div className={styles.imageCaption}>
              <span className={styles.dishName}>
                Tuwo Shinkafa & Miyan Taushe
              </span>

              <span className={styles.dishPrice}>₦3,500</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
