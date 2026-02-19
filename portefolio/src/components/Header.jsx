import { useState, useEffect } from "react";

export default function Header({ darkMode, setDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = [
        "hero",
        "A propos",
        "stack",
        "projets",
        "expériences",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? `${darkMode ? "bg-black/90" : "bg-white/90"} backdrop-blur-lg shadow-lg rounded-2xl mx-auto max-w-[70%] my-3 px-8 py-3 ${darkMode ? "border-white/10" : "border-black/10"} border`
          : "bg-transparent px-8 py-6 max-w-7xl mx-auto"
      }`}
    >
      <div className="flex items-center justify-between">
        <a
          href="#hero"
          className="text-2xl font-bold hover:opacity-70 transition-opacity flex items-center gap-2"
        >
          <span className="text-3xl">{"</>"}</span>
          <span>Murat Eren</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {["A propos", "Stack", "Projets", "Expériences", "Contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={`text-sm font-medium transition-all hover:opacity-100 ${
                    activeSection === item.toLowerCase()
                      ? "opacity-100"
                      : "opacity-50"
                  }`}
                >
                  {item}
                </a>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${darkMode ? "bg-white/10" : "bg-black/10"} hover:scale-110 transition-transform`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <a
            href="#contact"
            className={`hidden md:block px-6 py-2.5 rounded-lg text-sm font-medium transition-all hover:scale-105 ${
              darkMode ? "bg-white text-black" : "bg-black text-white"
            }`}
          >
            Me contacter
          </a>
        </div>
      </div>
    </nav>
  );
}
