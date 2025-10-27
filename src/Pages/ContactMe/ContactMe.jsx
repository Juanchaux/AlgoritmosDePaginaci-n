import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactMe() {
  return (
    <section id="contact-me" className="flex flex-col justify-center items-center py-60  mt-12 md:py-36 lg:py-40 bg-dark text-white">
      <div className="container mx-auto text-center">
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-3xl md:text-5xl font-bold mb-4"
        >
          Connect with Me!
        </motion.h2>

        {/* Descripción */}
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-2xl px-4 md:px-36 2xl:px-16  md:text-lg mb-8"
        >
          Do you have any questions or want to know more about my work? Feel free to reach out to me through my social media! I'm available on various platforms.
        </motion.p>

        {/* Social media icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex justify-center gap-6"
        >
          {/* Instagram */}
          <motion.a
            href="https://www.instagram.com/juan_chaux11"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-gray-200 transition duration-300 hover:scale-125"
            whileHover={{ scale: 1.25 }}
          >
            <FaInstagram />
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/juan-jose-chaux-gallego/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-gray-200 transition duration-300 hover:scale-125"
            whileHover={{ scale: 1.25 }}
          >
            <FaLinkedin />
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/Juanchaux"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl transition duration-300 hover:scale-125"
            whileHover={{ scale: 1.25 }}
          >
            <FaGithub />
          </motion.a>
        </motion.div>

        {/* Botón de correo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-8"
        >
          <motion.a
            href="mailto:juanjochaux1102@gmail.com"
            className="bg-white text-violet py-2 px-6 rounded-lg font-semibold hover:bg-violet hover:text-white transition duration-300"
            whileHover={{ scale: 1.05 }}
          >
            Send me an email
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
