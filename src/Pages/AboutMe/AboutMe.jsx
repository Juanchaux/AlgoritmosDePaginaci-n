import React, { useState } from "react";
import { motion } from "framer-motion";
import ChipImage from "../../Media/chip.png";
import Button from "../../Components/Button/Button";



export default function AboutMe() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white pt-20 pb-0 px-10"
    >
      {/* Header Section */}
      <div className="container mx-auto grid place-items-center justify-items-center grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex place-items-center justify-items-center"
        >
          <motion.img
            src={ChipImage}
            alt="Processor Chip"
            className="w-64 h-64 rounded-2xl object-cover"
            style={{
              filter:
                "contrast(120%) invert(8%) sepia(100%) saturate(8545%) hue-rotate(275deg)",
            }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center md:text-left text-violet"
        >
          <h2 className="text-5xl font-bold mb-6">
            About <span className="text-violet">Paging</span>
          </h2>
          <p className="text-lg text-gray-300">
            <span className="text-violet font-semibold">Paging algorithms</span>{" "}
            are essential in modern{" "}
            <span className="text-violet font-semibold">operating systems</span>{" "}
            because they determine how{" "}
            <span className="text-violet font-semibold">memory</span> is
            allocated and managed efficiently when multiple processes compete
            for limited physical resources. They decide which{" "}
            <span className="text-violet font-semibold">pages</span> to keep in
            memory and which to replace, directly impacting the system’s{" "}
            <span className="text-violet font-semibold"> performance</span> and
            <span className="text-violet font-semibold"> responsiveness</span>.
            These algorithms help minimize
            <span className="text-violet font-semibold"> page faults</span>,
            reduce access time, and ensure fair
            <span className="text-violet font-semibold"> resource distribution </span>{" "}
            among processes.
            <br />
            <br />
            The concept of{" "}
            <span className="text-violet font-semibold">paging</span> was
            introduced in the 1960s as part of
            <span className="text-violet font-semibold"> virtual memory systems </span>
            , with early contributions from researchers like{" "}
            <span className="text-violet font-semibold">Peter Denning</span>,
            who developed the
            <span className="text-violet font-semibold"> working set model</span>
            , and
            <span className="text-violet font-semibold"> William Stallings</span>
            , who later formalized and expanded many of these principles. Their
            work laid the foundation for classic algorithms such as{" "}
            <span className="text-violet font-semibold"> FIFO</span>,
            <span className="text-violet font-semibold"> LRU</span>, and
            <span className="text-violet font-semibold"> Optimal</span>, which
            remain core to
            <span className="text-violet font-semibold"> memory management</span>{" "}
            research and implementation today.
          </p>

          <p className="text-lg text-gray-300 mt-4 mb-8">
            Below you can explore each algorithm, its logic, strengths, and
            weaknesses.
          </p>

          <Button
            text="Go to Algorithms"
            onClick={() => scrollToSection("algorithms")}
            className="mt-8 inline-block px-6 py-3 bg-violet text-white text-lg font-semibold rounded-xl shadow-md hover:bg-violet-dark transition"
            whileHover={{ scale: 1.05 }}
          />
        </motion.div>
      </div>

      {/* Paging Algorithms Section */}
      <motion.div
        id="algorithms"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true, amount: 0.3 }}
        className="mt-16 container mx-auto mb-28"
      >
        <h3 className="text-4xl font-bold text-center mb-8">
          Paging Algorithms
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AlgorithmCard
            name="FIFO (First-In, First-Out)"
            description="Replaces the oldest loaded page in memory, following the order of arrival."
            strength="Very simple and easy to implement."
            weakness="Can replace a page that is still frequently used, causing unnecessary faults."
          />

          <AlgorithmCard
            name="LRU (Least Recently Used)"
            description="Replaces the page that has not been used for the longest time."
            strength="Accurately models real-world behavior in many cases."
            weakness="Requires tracking page usage history, which adds overhead."
          />

          <AlgorithmCard
            name="MRU (Most Recently Used)"
            description="Removes the most recently accessed page from memory."
            strength="Effective in systems where recently used pages are less likely to be reused soon."
            weakness="Performs poorly in most typical workloads compared to FIFO or LRU."
          />

          <AlgorithmCard
            name="Optimal"
            description="Replaces the page that will not be used for the longest period in the future."
            strength="Theoretical best performance with the minimum number of page faults."
            weakness="Requires knowledge of future references — not practical in real systems."
          />

          <AlgorithmCard
            name="Reference Bit (Clock)"
            description="Uses a reference bit to track recently used pages and cycles through memory in a circular way."
            strength="Efficient LRU approximation with less overhead."
            weakness="Does not always identify the least recently used page accurately."
          />
        </div>
      </motion.div>
    </section>
  );
}

// Algorithm Card Component
const AlgorithmCard = ({ name, description, strength, weakness }) => (
  <motion.div
    className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:border-violet/60 transition duration-300 flex flex-col justify-between"
    whileHover={{ scale: 1.05 }}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true, amount: 0.3 }}
  >
    <h4 className="text-xl font-bold text-violet mb-3 text-center">{name}</h4>
    <p className="text-gray-300 text-sm mb-4">{description}</p>
    <div className="mt-auto">
      <p className="text-green-400 text-sm font-semibold">
        Strength:{" "}
        <span className="text-gray-300 font-normal">{strength}</span>
      </p>
      <p className="text-red-400 text-sm font-semibold mt-2">
        Weakness:{" "}
        <span className="text-gray-300 font-normal">{weakness}</span>
      </p>
    </div>
  </motion.div>
);
