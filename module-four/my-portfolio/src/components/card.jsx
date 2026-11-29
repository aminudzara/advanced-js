import styles from "./card.module.css";

/**
 * Displays a single portfolio project card with a thumbnail, summary, and technology tags.
 *
 * @param {object} props
 * @param {string} props.title - Project name shown as the card heading and image alt text.
 * @param {string} props.description - Brief overview of the project's purpose and stack.
 * @param {string} props.imageUrl - Path or URL to the project preview image.
 * @param {string[]} props.tags - Technology/tool labels displayed as pills at the bottom.
 */
function Card({ title, description, imageUrl, tags }) {
  return (
    <div className={styles.card}>
      <img src={imageUrl} alt={title} className={styles.cardThumbnail} />
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>

      {/* Technology / skill tag pills */}
      <div className={styles.cardTags}>
        {tags.map((tag, index) => (
          <span key={index} className={styles.cardTag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Card;
