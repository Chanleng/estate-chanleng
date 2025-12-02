import React, { useRef } from "react";
import { assets } from "../assets/assets";
import { projectsData } from "../assets/assets";
import { motion } from "motion/react";

const Projects = () => {
  const scrollRef = useRef();
  const scrollAmount = 320; // width of one card + gap (80 * 4 = 320px approx)

  const scrollNext = () => {
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollPrev = () => {
    scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      id="Projects"
      className="container py-4 my-20 w-full mx-auto overflow-hidden lg:px-32 md:px-20"
    >
      <h1 className="text-2xl md:text-4xl font-bold text-center">
        Projects{" "}
        <span className="font-light underline-offset-4 decoration-1 underline mb-2">
          Completed
        </span>
      </h1>
      <p className="max-w-80 mt-2 text-center text-gray-500 mx-auto">
        Crafting Spaces, Building Legacies—Explore Our Portfolio
      </p>
      <div className="flex justify-end items-center mb-8 px-6">
        <button
          onClick={scrollPrev}
          className="bg-gray-300 p-3 mr-2 rounded-sm"
          aria-label="Previous project"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={scrollNext}
          className="bg-gray-300 p-3 mr-2 rounded-sm"
          aria-label="Next project"
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>
      <div className="container mx-auto px-8">
        <div
          ref={scrollRef}
          className="flex gap-8 scroll-smooth overflow-x-scroll no-scroll-bar"
        >
          {projectsData.map((project, index) => {
            return (
              <div
                className="relative shrink-0-0 w-full max-w-80 min-w-80 "
                key={index}
              >
                <img
                  className="w-full h-auto mb-14"
                  src={project.image}
                  alt=""
                />
                <div className="  absolute bottom-5 right-0 left-0 flex justify-center">
                  <div className="inline-block px-4 py-2 bg-white w-3/4">
                    <p className="text-xl font-medium">{project.title}</p>
                    <p className="text-gray-500 font-light">
                      {project.price} <span>|</span> {project.location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
