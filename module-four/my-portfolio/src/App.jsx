import Navbar from "./components/navbar";
import "./App.css";

/**
 * Root portfolio layout combining the sticky navbar, main page sections,
 * and footer inside a full-height flex shell.
 */
function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main"></main>
    </div>
  );
}

export default App;
