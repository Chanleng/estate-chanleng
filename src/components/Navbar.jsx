import { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [showMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 md:px-20 lg:px-32 bg-transparent ">
        <img src={assets.logo} alt="" />
        <ul className="text-white hidden md:flex gap-6 text-xl">
          <a href="#Header">Home</a>
          <a href="#About">About</a>
          <a href="#Projects">Projects</a>
          <a href="#Testimonials">Testimonials</a>
        </ul>
        <button className="bg-white rounded-full px-4 py-1 hidden md:block cursor-pointer">
          Sign up
        </button>
        <img
          onClick={() => setShowMobileMenu(true)}
          src={assets.menu_icon}
          className="md:hidden w-7"
          alt=""
        />
      </div>
      {/*for mobile screen */}
      <div
        className={`${
          showMobileMenu ? "fixed w-full" : "h-0 w-0"
        } top-0 bottom-0 right-0 bg-white md:hidden overflow-hidden transition-all`}
      >
        <div className="flex justify-end p-6">
          <img
            onClick={() => setShowMobileMenu(false)}
            src={assets.cross_icon}
            className="w-6"
            alt=""
          />
        </div>
        <ul className="flex justify-center flex-col items-center mt-16 gap-4 text-x">
          <a href="#Home" onClick={() => setShowMobileMenu(false)} className="inline-block">
            Home
          </a>
          <a href="#About" onClick={() => setShowMobileMenu(false)} className="inline-block">
            About
          </a>
          <a href="#Projects" onClick={() => setShowMobileMenu(false)} className="inline-block">
            Projects
          </a>
          <a href="#Testimonials" onClick={() => setShowMobileMenu(false)} className="inline-block">
            Testimonials
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
