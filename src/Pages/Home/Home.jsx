import React from "react";
import NavBar from "../../Components/NavBar/NavBar";
import HeroSection from "../../Pages/HeroSection/HeroSection.jsx";
import AboutMe from "../../Pages/AboutMe/AboutMe.jsx";
import ContactMe from "../ContactMe/ContactMe.jsx";
import BeyondTheCode from "../BeyondTheCode/BeyondTheCode.jsx";


export default function Home() {
  return (
    <div className="h-auto bg-dark text-white flex flex-col">
      {/* NavBar */}
      <NavBar />

      {/* Secciones */}
      <HeroSection />
      <AboutMe />
      <BeyondTheCode />
      <ContactMe />

      {/* Footer */}
    </div>
  );
}
