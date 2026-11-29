import Navbar from "./components/navbar.jsx";
import "./App.css";
import Hero from "./components/hero.jsx";
import CardContainer from "./components/card-container.jsx";

/**
 * Root portfolio layout combining the sticky navbar, main page sections,
 * and footer inside a full-height flex shell.
 */
function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Hero />
        <CardContainer />
      </main>
    </div>
  );
}

export default App;
