import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const buttonVariants = {
  hover: { scale: 1.1, transition: { duration: 0.15, ease: "easeOut" } },
  initial: { scale: 1 },
};

export default function Button({ text, href, variant = "primary", onClick, type = "button" }) {
  const baseStyles =
    "px-6 py-3 rounded-lg text-lg md:text-l 2xl:text-xl font-semibold transition-all duration-150 ease-out";
  const variants = {
    primary: "border-4 border-violet bg-violet text-white shadow-lg hover:bg-opacity-90",
    secondary: "border-4 border-violet text-white hover:bg-violet hover:text-white",
  };

  return href ? (
    <motion.a
      href={href}
      className={`${baseStyles} ${variants[variant]}`}
      variants={buttonVariants}
      whileHover="hover"
      initial="initial"
      target="_blank"
    >
      {text}
    </motion.a>
  ) : (
    <motion.button
      type={type}
      className={`${baseStyles} ${variants[variant]}`}
      variants={buttonVariants}
      whileHover="hover"
      initial="initial"
      onClick={onClick}
    >
      {text}
    </motion.button>
  );
}

// **Validación de Props con PropTypes**
Button.propTypes = {
  text: PropTypes.string.isRequired,
  href: PropTypes.string,
  variant: PropTypes.oneOf(["primary", "secondary"]),
  onClick: PropTypes.func,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};
