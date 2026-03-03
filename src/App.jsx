import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickLinks from "./components/QuickLinks";
import Announcements from "./components/Announcements";
import Departments from "./components/Departments";
import Placements from "./components/Placements";
import Research from "./components/Research";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <QuickLinks />
      <Announcements />
      <Departments />
      <Placements />
      <Research />
      <Footer />
    </div>
  );
}

export default App;