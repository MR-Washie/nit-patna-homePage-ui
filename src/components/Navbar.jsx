import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all ${
      scrolled ? "bg-white shadow-md" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-900">NIT Patna</h1>
        <div className="hidden md:flex space-x-6 font-medium">
          <a href="#">About</a>
          <a href="#">Academics</a>
          <a href="#">Admissions</a>
          <a href="#">Research</a>
          <a href="#">Placements</a>
          <a href="#">Contact</a>
        </div>
        <button className="bg-yellow-500 text-white px-4 py-2 rounded-md">
          Apply Now
        </button>
      </div>
    </nav>
  );
}