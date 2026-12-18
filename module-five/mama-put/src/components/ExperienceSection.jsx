import styles from "./ExperienceSection.module.css";

function Card({ title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}> {/* Icon content */}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={`mp-eyebrow ${styles.eyebrow}`}>Our Values</span>
        <h2 className={styles.title}>The MamaPut Experience</h2>
        <p className={styles.intro}>
          Every detail is designed to nourish your spirit and reconnect you to
          wholesome, authentic culinary roots.
        </p>
      </div>
      <div className={`mp-container ${styles.grid}`}>
        <Card
          title="Freshly Prepared"
          description="Every dish is cooked fresh daily in open, copper-accented kitchens to ensure optimal aroma, vibrant taste, and royal consistency in every pot."
        />
        <Card
          title="Authentic Arewa Flavours"
          description="We preserve indigenous recipes using authentic baobab leaves, ground kuli-kuli, wild cloves, and unrefined grains for genuine taste."
        />
        <Card
          title="A Taste of Home"
          description="Whether gathering for a lively family feast or dropping in for an intimate solo lunch, you will be enveloped by the welcoming hearth of family."
        />
      </div>
    </section>
  );
}

export default ExperienceSection;
