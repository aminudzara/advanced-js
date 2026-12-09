import Card from "./card";
import styles from "./card-container.module.css";
import dashboardImage from "../assets/medshift_dashboard.png";
import inviteImage from "../assets/event_invite.png";
import coverageImage from "../assets/dashboard.png";

// Featured portfolio projects displayed in the showcase grid
const cards = [
  {
    title: "MedShift",
    description:
      "Lightweight, offline-ready clinical handoff tool engineered to prevent communication gaps during hospital shift turnovers. Built with zero-dependency vanilla HTML, CSS, and JavaScript, it features fast patient entry, automated high-risk flagging, and localStorage persistence for instant reliability across nursing stations and mobile devices.",
    imageUrl: dashboardImage,
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Event Invite",
    description:
      "Clean, responsive invitation layout built with semantic HTML and vanilla CSS to present key event logistics—including schedule, venue, and attire—with clear visual hierarchy. It pairs scannable event details with a styled mock RSVP form designed for effortless guest interaction across desktop and mobile screens.",
    imageUrl: inviteImage,
    tags: ["HTML", "CSS"],
  },
  {
    title: "Public Health Coverage",
    description:
      "End-to-end data analytics project covering data validation in Excel, schema creation and ingestion in PostgreSQL, and multi-page interactive reporting in Power BI. Using custom DAX measures, TopoJSON regional boundary maps, and decomposition trees, it uncovers regional coverage gaps and disparities between population density and healthcare facility distribution across Nigeria.",
    imageUrl: coverageImage,
    tags: ["Excel", "PostgreSQL", "Power BI"],
  },
];

/**
 * Project showcase section ("Selected Projects") anchored at #selected-work.
 * Renders the static project list in a responsive multi-column grid.
 */
function CardContainer() {
  return (
    <section className={styles.cardsSection} id="selected-work">
      <div className={styles.cardsSectionInner}>
        {/* Section heading and timeframe indicator */}
        <div className={styles.cardsSectionHeader}>
          <h2 className={styles.cardsSectionTitle}>Selected Projects</h2>
          <span className={styles.cardsSectionAction}>2025 — 2026</span>
        </div>

        {/* Responsive grid of project cards */}
        <div className={styles.cardsSectionGrid}>
          {cards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              imageUrl={card.imageUrl}
              tags={card.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CardContainer;
