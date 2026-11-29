import Navbar from "./components/navbar.jsx";
import "./App.css";
import Hero from "./components/hero.jsx";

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
      </main>
    </div>
  );
}

export default App;
