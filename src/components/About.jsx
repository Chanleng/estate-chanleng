import React from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const About = () => {
  return (
    <motion.div
    initial={{opacity:0, x:200}}
    transition={{duration:1}}
    whileInView={{opacity:1, x:0}}
    viewport={{once:true}}
      id="About"
      className="flex flex-col justify-cente items-center py-4 md:px-20 lg:px-32 container mx-auto p-14"
    >
      <h1 className="mt-8 text-2xl md:text-4xl font-bold">
        About{" "}
        <span className="font-light underline decoration-1 underline-offset-4">
          Our Brand
        </span>
      </h1>
      <p className="max-w-[310px] text-center text-gray-500 py-3">
        Passionate About Properties, Dedicated to Your Vision
      </p>
      <div className="flex flex-col md:flex-row items-center mt-10 md:items-start gap-20">
        <img
          src={assets.brand_img}
          alt=""
          className="w-full sm:w-1/2 max-w-lg"
        />
        <div className="flex flex-col items-center mt-10 md:items-start">
          <div className="grid grid-cols-2 gap-10 mt-10">
            <div>
              <p className="text-2xl md:text-4xl">10+</p>
              <p className="text-gray-500">Years of Excellence</p>
            </div>
            <div>
              <p  className="text-2xl md:text-4xl">12+</p>
              <p className="text-gray-500">Projects Completed</p>
            </div>

            <div >
              <p  className="text-2xl md:text-4xl">20+</p>
              <p className="text-gray-500">Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p  className="text-2xl md:text-4xl">25+</p>
              <p className="text-gray-500">Ongoing Projects</p>
            </div>
          </div>
          <p className="mt-10 max-w-120">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            quasi, assumenda doloremque odio sunt ex possimus! Accusantium
            officia nam recusandae? Deserunt expedita reprehenderit obcaecati
            veritatis eveniet quisquam eaque est iure?
          </p>
          <button className="bg-blue-600 rounded-md px-8 py-2 text-white mt-5 cursor-pointer">Learn more</button>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
