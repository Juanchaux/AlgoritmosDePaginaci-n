import React from "react";
import SparklesLarge from "../../Components/SparklesLarge/SparklesLarge";

export default function BeyondTheCode() {
  return (
    <section
      id="beyond"
      className="min-h-screen bg-black text-white pt-20 pb-0 px-10"
    >
    <div className="min-h-screen flex flex-col justify-center items-center bg-black text-white">
      {/* Título de la sección */}
      <div className="w-full text-center mt-12 mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500 drop-shadow-lg">
          Memory Replacement Algorithms Simulator
        </h1>
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
          Experiment with FIFO, LRU, OPT, MRU, and Bit-Ref. —
          visualize how page replacement works.
        </p>
      </div>

      {/* Sección principal de simulación */}
      <SparklesLarge />
    </div>
    </section>
  );
}
