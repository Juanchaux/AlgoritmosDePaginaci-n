import React, { useState } from "react";



export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);



  // Función para hacer scroll suave
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false); // Cierra el menú en móvil después de hacer scroll
    }
  };

  return (
    <nav className="md:fixed top-0 w-full h-20 bg-black bg-opacity-70 backdrop-blur-md text-white font-sans shadow-lg z-50">
      <div className="flex items-center justify-between py-4 px-6 md:px-12">
        {/* Logo */}
        <h1
          className="font-normal text-3xl lg:text-4xl cursor-pointer md:text-2xl"
          onClick={() => scrollToSection("home")}
        >
          PAGI <span className="text-violet">NARIUS.</span>
        </h1>

        {/* Menú Desktop */}
        <div className="hidden md:flex text-xl lg:space-x-10 md:space-x-6">
          <button
            onClick={() => scrollToSection("home")}
            className="hover:text-violet transition-colors duration-200"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("about")}
            className="hover:text-violet transition-colors duration-200"
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("beyond")}
            className="hover:text-violet transition-colors duration-200"
          >
            Simulator
          </button>
          <button
            onClick={() => scrollToSection("contact-me")}
            className="hover:text-violet transition-colors duration-200"
          >
            Contact
          </button>
        </div>

      </div>
    </nav>
  );
}
