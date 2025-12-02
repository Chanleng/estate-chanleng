import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="bg-gray-900 px-4 md:px-20 lg:px-32 pt-10">
      <div className="flex flex-col md:flex-row justify-between mb-10">
        <div className="w-full md:w-1/3">
          <img src={assets.logo_dark} alt="" />
          <p className="text-gray-400 mt-4">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>
        <div className="w-full  md:w-1/5">
          <p className="text-white text-xl font-bold">Company</p>
          <ul className="flex flex-col gap-2 mt-4">
            <a className="text-gray-400 hover:text-white" href="#Header">
              Home
            </a>
            <a className="text-gray-400 hover:text-white" href="#About">
              About us
            </a>
            <a className="text-gray-400 hover:text-white" href="#Contact">
              Contact us
            </a>
            <a className="text-gray-400 hover:text-white" href="#Header">
              Privacy policy
            </a>
          </ul>
        </div>
        <div className="w-full  md:w-1/3">
          <p className="text-white text-xl font-bold">
            Subscribe to our newsletter
          </p>
          <p className="text-gray-400 mt-4 max-w-[80%]">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex gap-2 mt-4">
            <input
              type="text"
              className="bg-gray-800 focus:outline-0 px-4 py-1.5 text-gray-400"
              placeholder="Enter your email"
            />
            <button className="bg-blue-500 text-white px-4 font-medium rounded-md cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="text-center border-t border-gray-600 py-4">
        <p className="text-gray-400">Copyright 2025 © Chanleng. All Right Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
