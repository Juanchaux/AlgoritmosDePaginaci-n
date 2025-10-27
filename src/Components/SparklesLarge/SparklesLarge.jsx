import React, { useState, useCallback } from "react";
import { loadSlim } from "tsparticles-slim"; // ✅ versión ligera que sí carga bien
import Particles from "react-tsparticles";
import { motion } from "framer-motion";
import astronauta from "../../Media/astronau2.png";
import { runFifo } from "../Fifo/fifo";
import { runLru } from "../Lru/Lru";
import { runOpt } from "../Opt/Opt";
import { runRefBit } from "../BitRef/Bit";
import { runMru } from "../Mru/Mru";

const SparklesLarge = () => {
  // Estados para la simulación
  const [algorithm, setAlgorithm] = useState("");
  const [pages, setPages] = useState("");
  const [capacity, setCapacity] = useState("");
  const [result, setResult] = useState(null);

  // Inicializa las partículas (NO TOCAR)
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // Configuración de las partículas (NO TOCAR)
  const particlesOptions = {
    background: {
      color: { value: "transparent" },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: { enable: false },
        onHover: { enable: false },
        resize: true,
      },
    },
    particles: {
      color: { value: "#ffffff" },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "out" },
        random: false,
        speed: 0.5,
        straight: false,
      },
      number: {
        value: 80,
        density: { enable: true, area: 800 },
      },
      opacity: { value: 0.6 },
      shape: { type: "circle" },
      size: { value: { min: 0.5, max: 1.5 } },
    },
    detectRetina: true,
  };

  // Maneja la simulación
  const handleRun = () => {
    if (!algorithm || !pages || !capacity) {
      alert("Please fill all fields before running the simulation.");
      return;
    }

    const pageArray = pages
      .split(",")
      .map((p) => parseInt(p.trim()))
      .filter((p) => !isNaN(p));

    let simulationResult;
    if (algorithm === "FIFO")
      simulationResult = runFifo(pageArray, Number(capacity));
    else if (algorithm === "LRU")
      simulationResult = runLru(pageArray, Number(capacity));
    else if (algorithm === "OPT")
      simulationResult = runOpt(pageArray, Number(capacity));
    else if (algorithm === "REF")
      simulationResult = runRefBit(pageArray, Number(capacity));
    else if (algorithm === "MRU")
      simulationResult = runMru(pageArray, Number(capacity));

    setResult(simulationResult);
  };

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center w-full h-screen overflow-hidden bg-black mb-20">
      {/* Fondo de partículas */}
      <div className="absolute inset-0 z-0">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={particlesOptions}
        />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full h-full px-8">
        {/* Imagen del astronauta (NO TOCAR) */}
        <motion.div
          className="flex-1 flex justify-center items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={astronauta}
            alt="Astronauta"
            className="max-w-[300px] md:max-w-[400px] drop-shadow-lg"
          />
        </motion.div>

        {/* Cuadro violeta con simulador */}
        <motion.div
          className="flex-1 flex justify-center items-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="w-full md:w-3/4 bg-purple-700 bg-opacity-80 p-8 rounded-2xl shadow-2xl backdrop-blur-md text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Memory Page Replacement Simulator
            </h2>

            <label className="block mb-2 font-semibold">Algorithm:</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="w-full p-2 rounded bg-gray-900 text-white mb-4 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <option value="">Select an algorithm</option>
              <option value="FIFO">FIFO</option>
              <option value="LRU">LRU</option>
              <option value="OPT">OPT</option>
              <option value="REF">Ref. Bit</option>
              <option value="MRU">MRU</option>
            </select>

            <label className="block mb-2 font-semibold">
              Page References (comma-separated):
            </label>
            <input
              type="text"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Example: 1, 3, 0, 3, 5, 6, 3, 1"
              className="w-full p-2 rounded bg-gray-900 text-white mb-4 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <label className="block mb-2 font-semibold">Frame Capacity:</label>
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Example: 3"
              className="w-full p-2 rounded bg-gray-900 text-white mb-4 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <button
              onClick={handleRun}
              className="w-full bg-purple-500 hover:bg-purple-600 transition p-3 rounded-lg font-bold"
            >
              Run Simulation
            </button>

            {result && (
              <div className="mt-6 bg-black bg-opacity-60 p-4 rounded-lg text-center border border-purple-400">
                <p className="font-semibold text-lg">
                  Page Faults: {result.pageFaults}
                </p>
                <p className="mt-2 text-sm text-gray-300">
                  Frame states: {JSON.stringify(result.frames)}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SparklesLarge;
