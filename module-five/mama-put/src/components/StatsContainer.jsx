import Stat from "./Stat.jsx";
import styles from "./StatsContainer.module.css";

function StatsContainer() {
  const stats = [
    { value: "100%", label: "Local Spices" },
    { value: "Daily", label: "Fresh Batches" },
    { value: "Heritage", label: "Arewa Recipes" },
  ];

  return (
    <div className={styles.stats}>
      {stats.map((stat, index) => (
        <Stat key={index} value={stat.value} label={stat.label} />
      ))}
    </div>
  );
}

export default StatsContainer;
