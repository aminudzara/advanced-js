import styles from "./ContactSection.module.css";

function ContactCard({ icon, label, value, subtext }) {
  return (
    <div className={styles.detail}>
      <div className={styles.detailIcon}>{icon}</div>
      <div className={styles.detailLabel}>{label}</div>
      <div className={styles.detailValue}>{value}</div>
      {subtext && <div className={styles.detailSubtext}>{subtext}</div>}
    </div>
  );
}

function ContactSection() {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.heading}>
          <span className={`mp-eyebrow ${styles.eyebrow}`}>Connect</span>
          <h2 className={styles.title}>Visit Us or Get in Touch</h2>
          <p className={styles.intro}>
            We are ready to welcome you with warm Arewa hospitality. Walk in for
            a fresh bowl or reserve your table in advance.
          </p>
        </div>
        <div className={styles.details}>
          <ContactCard
            label="Our Sanctuaries"
            value="Mubi & Jimeta"
            subtext="Plot 123, Ahmadu Bello Way, Mubi"
          />
          <ContactCard
            label="Concierge Line"
            value="+234 (0) 800 MAMAPUT"
            subtext="Direct reservations & takeaway orders"
          />
          <ContactCard
            label="Service Hours"
            value="Mon – Sun: 12PM – 10:30PM"
            subtext="Fresh cooking starts promptly daily"
          />
        </div>
        <div className={styles.callout}>
          <div className={styles.calloutCopy}>
            <h3 className={styles.calloutTitle}>
              Planning a private feast or celebration?
            </h3>
            <p className={styles.calloutText}>
              Our team curates custom banquet menus for your gatherings.
            </p>
          </div>
          <div className={styles.calloutActions}>
            <button
              className={`mp-button ${styles.calloutAction}`}
              type="button"
            >
              Get in Touch
            </button>
            <button className={`mp-button mp-button-primary`} type="button">
              Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
