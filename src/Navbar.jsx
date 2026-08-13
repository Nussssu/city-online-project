import { MapPin } from "lucide-react";
import logo from "./assets/logo.svg";

const Navbar = () => {
  return (
    <header className="w-full bg-[#15151e] text-[#F4F4F4] antialiased select-none font-['DM_Sans',sans-serif]">
      {/* 1. UPPER MINI BAR */}
      <div className="max-w-[1920px] mx-auto px-[200px] py-2.5 flex justify-between items-center text-[#F4F4F4] text-[16px] font-normal leading-[1.3em] tracking-[0.32px]">
        {/* Left Location */}
        <div className="flex items-center gap-2">
          <span>Your Location</span>
          <MapPin size={16} className="text-[#F4F4F4]" />
          <span>Dhaka, Bangladesh</span>
        </div>

        {/* Right Quick Links */}
        <div className="flex items-center gap-6">
          <a href="#login" className="text-[#F4F4F4]">
            Log In
          </a>
          <a href="#support" className="text-[#F4F4F4]">
            Support
          </a>
          <a href="#billpay" className="text-[#F4F4F4]">
            Bill Pay
          </a>
        </div>
      </div>

      {/* 2. LOWER MAIN NAVBAR */}
      <div className="max-w-[1920px] h-[90px] mx-auto px-[200px] flex justify-between items-center relative text-[#F4F4F4] text-[18px] font-medium leading-[1.3em] tracking-[0.54px]">
        {/* LOGO */}
        <div className="w-[183.38px] h-[32px] flex items-center justify-start flex-shrink-0">
          <img
            src={logo}
            alt="City Online Logo"
            className="w-[183.38px] h-[32px] object-contain"
          />
        </div>

        {/* MIDDLE MENU LINKS */}
        <nav className="hidden lg:flex items-center justify-between gap-8 text-center font-['DM_Sans',sans-serif]">
          <a href="#home" className="text-[#FABA21]">
            Home
          </a>
          <a href="#about" className="text-[#F4F4F4]">
            About Us
          </a>
          <a href="#services" className="text-[#F4F4F4]">
            Services
          </a>
          <a href="#packages" className="text-[#F4F4F4]">
            Packages
          </a>
          <a href="#products" className="text-[#F4F4F4]">
            Products
          </a>
          <a href="#coverage" className="text-[#F4F4F4]">
            Coverage Area
          </a>
          <a href="#blog" className="text-[#F4F4F4]">
            Blog
          </a>
        </nav>

        {/* GRADIENT SWAP BUTTON */}
        <div className="flex items-center justify-end flex-shrink-0">
          <button
            type="button"
            className="relative p-[2px] inline-flex items-center justify-center overflow-hidden rounded-[52px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] transition-opacity duration-500 group-hover:opacity-0"></span>
            <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>

            <span className="relative w-[163.5px] h-[52px] px-[30px] py-[14px] transition-colors duration-300 ease-out bg-[#15151e] group-hover:bg-[#1E2E4A] rounded-[50px] flex items-center justify-center">
              <span className="relative text-[#FFFFFF] text-center font-medium font-['DM_Sans',sans-serif]">
                Contact Us
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
