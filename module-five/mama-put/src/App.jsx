import Header from "./components/Header";
import "./App.css";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import ExperienceSection from "./components/ExperienceSection";
import { useState } from "react";

function App() {
  const [orderCount, setOrderCount] = useState(0);

  function handleAddToCart() {
    setOrderCount((prevCount) => prevCount + 1);
  }

  return (
    <div className="app-shell">
      <Header orderCount={orderCount} />
      <main className="app-main">
        <Hero />
        <MenuSection onAddToCart={handleAddToCart} />
        <ExperienceSection />
      </main>
    </div>
  );
}

export default App;
