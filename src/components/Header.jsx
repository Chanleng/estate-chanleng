import React from "react";
import Navbar from "./Navbar";
import { motion } from "motion/react";

const Header = () => {
  return (
    <div
      id="Header"
      className="min-h-screen bg-cover bg-center mb-4 flex items-center overflow-hidden w-full"
      style={{ backgroundImage: "url('/header_img.png')" }}
    >
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mx-auto py-4 px-4 md:px-20 lg:px-32"
      >
        <h1 className="text-5xl sm:text-6xl md:text-[82px] text-white font-semibold inline-block max-w-3xl mt-20">
          Explore homes that fit your dreams
        </h1>
        <div className="space-x-6 mt-16">
          <a className="px-8 py-3 border rounded-md text-white" href="">
            Projects
          </a>
          <a
            className="px-8 py-3 bg-blue-600 rounded-md text-white cursor-pointer"
            href="#Contact"
          >
            Contact us
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Header;
