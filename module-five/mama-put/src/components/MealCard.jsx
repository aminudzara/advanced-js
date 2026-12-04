import styles from "./MealCard.module.css";

function MealCard({ image, badge, name, price, description, onAddToCart }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={image} alt={name} className={styles.image} />
        <span className={styles.badge}>{badge}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.topLine}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.price}>₦{price.toFixed(2)}</span>
        </div>
        <p className={styles.description}>{description}</p>
        <button
          className={styles.addButton}
          type="button"
          onClick={onAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default MealCard;
