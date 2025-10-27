import React, { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../Components/Button/Button.jsx";
import image1 from "../../Media/chip1.jpeg";
import { FloatingDockDemo } from "../../Components/FloatingDock/FloatingDock.jsx";

// Variantes de animación
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.6 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 1.5, ease: "easeOut" } },
};

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false); // Cierra el menú en móvil después de hacer scroll
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center  bg-center relative w-full h-[100vh]"
      style={{ backgroundImage: `url(${image1})` }}
      id="home"
    >
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Contenido animado */}
      <motion.div
        className="text-center relative z-10 w-11/12 md:w-3/4 md:mt-36"
        initial="hidden"
        animate="show"
        variants={containerVariants}
      >
        {/* Contenedor del título */}
        <motion.div
          variants={itemVariants}
          className="mb-30 lg:mb-10 lg:mt-20 "
        >
          <h1 className="font-bold text-4xl 2xl:text-6xl md:text-5xl mb-20">
            WE ARE PAGI{" "}
            <span className="text-white bg-violet bg-opacity-60 rounded px-4">
              NARIUS
            </span>
          </h1>
        </motion.div>

        {/* Contenedor del subtítulo */}
        <motion.div variants={itemVariants} className="mb-20">
          <p className="font-bold text-3xl md:text-4xl 2xl:text-5xl leading-snug md:leading-normal 2xl:leading-normal">
            "BEHIND EVERY PROCESS, THERE’S A MEMORY DECISION"{" "}
            <span className="text-white bg-violet bg-opacity-60 rounded px-4 pb-1">
              Memory Paging.
            </span>
          </p>
        </motion.div>

        {/* Botones */}
        <motion.div
          variants={itemVariants}
          className="hidden mb-10 md:flex md:flex-row md:justify-center md:items-center md:gap-6"
        >
          <Button
            text="Go to paging"
            variant="primary"
            onClick={() => scrollToSection("beyond")}
            className="duration-200"
          />
          <Button
            text="Contact Me"
            onClick={() => scrollToSection("contact-me")}
            variant="secondary"
            className="duration-200"
          />
        </motion.div>
      </motion.div>
      <div className=" md:hidden w-full bottom-10 z-10 fixed flex items-center justify-center">
        <FloatingDockDemo />
      </div>
    </div>
  );
}
