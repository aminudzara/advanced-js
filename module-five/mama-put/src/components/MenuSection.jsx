import styles from "./MenuSection.module.css";
import MealCard from "./MealCard";
import meal1Image from "../assets/meal1.jpg";
import meal2Image from "../assets/meal2.jpg";
import meal3Image from "../assets/meal3.jpg";
import meal4Image from "../assets/meal4.jpg";
import meal5Image from "../assets/meal5.jpg";
import meal6Image from "../assets/meal6.jpg";

function MenuSection({ onAddToCart }) {
  const meals = [
    {
      id: 1,
      image: meal1Image,
      badge: "Best Seller",
      name: "Tuwo Shinkafa & Miyan Taushe",
      price: 3500,
      description:
        "Soft rice swallow served with a rich pumpkin-based soup, prepared with traditional spices, crushed groundnuts, and tender meat cuts.",
    },
    {
      id: 2,
      image: meal2Image,
      badge: "Chef's Special",
      name: "Tuwo Masara & Miyan Kuka",
      price: 4000,
      description:
        "Traditional maize swallow served with nutritious baobab-leaf soup, dried catfish, dawadawa fermented locust beans, and assorted tender beef.",
    },
    {
      id: 3,
      image: meal3Image,
      badge: "Arewa Classic",
      name: "Dan Wake",
      price: 1500,
      description:
        "Soft bean-flour dumplings served warm with fragrant yaji pepper, groundnut vegetable oil drizzle, crisp sliced onions, and fresh garden vegetables.",
    },
    {
      id: 4,
      image: meal4Image,
      badge: "Breakfast & All Day",
      name: "Masa & Miyan Taushe",
      price: 2500,
      description:
        "Soft, fluffy pan-fried Northern Nigerian rice cakes with crisp golden edges, served warm with a flavourful spiced pumpkin and peanut sauce.",
    },
    {
      id: 5,
      image: meal5Image,
      badge: "Traditional",
      name: "Tuwo Shinkafa & Miyan Wake",
      price: 3000,
      description:
        "Traditional smooth rice swallow served with a hearty bean-based savoury soup, slow-cooked stock, and choice cuts of seasoned beef.",
    },
    {
      id: 6,
      image: meal6Image,
      badge: "Chilled Drink",
      name: "Fura da Nono",
      price: 1500,
      description:
        "A refreshing traditional elixir of spiced cooked millet-and-sorghum dumplings hand-whisked into rich, fermented fresh cow milk.",
    },
  ];

  return (
    <section className={`mp-container ${styles.section}`} id="menu">
      <div className={styles.heading}>
        <span className={`mp-eyebrow ${styles.eyebrow}`}>Popular Dishes</span>
        <h2 className={styles.title}>Authentic Flavours. Made with Love.</h2>
        <p className={styles.intro}>
          Enjoy the traditional meals of Arewa, freshly prepared with care and
          served just the way you love them.
        </p>
      </div>
      <div className={styles.grid}>
        {meals.map((meal) => (
          <MealCard key={meal.id} {...meal} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default MenuSection;
