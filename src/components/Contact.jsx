import React, { useState } from "react";
import { motion } from "motion/react";
const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "179dc24f-5f98-4efc-9691-40c8f9cbc83b");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResult("");
        event.target.reset();
        alert("success");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      id="Contact"
      className="container py-4 my-32 mb-40 w-full mx-auto overflow-hidden lg:px-32 md:px-20"
    >
      <h1 className="text-2xl md:text-4xl font-bold text-center">
        Contact{" "}
        <span className="font-light underline-offset-4 decoration-1 underline mb-2">
          With Us
        </span>
      </h1>
      <p className="max-w-80 mt-2 text-center text-gray-500 mx-auto md:mb-20 mb-5">
        Ready to Make a Move? Let’s Build Your Future Together
      </p>
      <form
        onSubmit={onSubmit}
        className="flex justify-center px-8 max-w-[700px] mx-auto flex-col gap-6"
      >
        <div className="flex flex-col md:flex-row  gap-4">
          <div className="w-full">
            <div className="text-lg mb-2 text-gray-600">Your Name</div>
            <input
              className=" focus:ring-2 focus:ring-blue-300 border border-gray-200 transition-all duration-300  focus-within:border-2 outline-0  w-full px-4 py-3 rounded-md"
              type="text"
              placeholder="Your Name"
              name="name"
              required
            />
          </div>
          <div className="w-full">
            <div className="text-lg mb-2 text-gray-600">Your Email</div>
            <input
              className="focus:ring-2 focus:ring-blue-300 border border-gray-200 transition-all duration-300  focus-within:border-2 outline-0  w-full px-4 py-3 rounded-md"
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
          </div>
        </div>
        <div className="">
          <div className="text-lg mb-2 text-gray-600">Your Message</div>
          <textarea
            rows={5}
            name="message"
            className="focus:ring-2 focus:ring-blue-300 border border-gray-200 transition-all duration-300  focus-within:border-2 outline-0  w-full px-4 py-3 rounded-md"
            id=""
            placeholder="Your Message"
            required
          ></textarea>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-md text-white px-8 w-[200px] py-2 mx-auto rounded-md cursor-pointer">
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

export default Contact;
