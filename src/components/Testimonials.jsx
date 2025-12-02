import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "motion/react";
const Testimonials = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      id="Testimonials"
      className="container py-4 my-32 w-full mx-auto overflow-hidden lg:px-32 md:px-20"
    >
      <h1 className="text-2xl md:text-4xl font-bold text-center">
        Customer{" "}
        <span className="font-light underline-offset-4 decoration-1 underline mb-2">
          Testimonials
        </span>
      </h1>
      <p className="max-w-80 mt-2 text-center text-gray-500 mx-auto md:mb-20 mb-5">
        Real Stories from Those Who Found Home with Us
      </p>
      <div className="flex gap-8 justify-center flex-wrap">
        {testimonialsData.map((testimonial, index) => {
          return (
            <div
              key={index}
              className="shadow-lg text-center max-w-[340px] px-8 py-14 rounded"
            >
              <img
                className="rounded-full mx-auto w-20 h-20 mb-4"
                src={testimonial.image}
                alt=""
              />
              <p className="text-xl font-medium mt-2">{testimonial.name}</p>
              <p className="text-sm text-gray-600">{testimonial.title}</p>
              <div className="flex justify-center my-2">
                {Array.from({ length: testimonial.rating }, (item, index) => {
                  return <img key={index} src={assets.star_icon} alt="" />;
                })}
              </div>
              <p className="text-gray-600">
                From the very first meeting, they understood my vision and
                helped me find the perfect property. Their attention to detail
                and commitment to client satisfaction is unmatched.
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Testimonials;
