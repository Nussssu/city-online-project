import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import logoSvg from "./assets/logo.svg";

const Footer = () => {
  return (
    <footer className="w-full bg-[#121C31] text-white pt-20 pb-8 px-6 sm:px-12 lg:px-24 font-sans select-none border-t border-[#182338]">
      <div className="max-w-[1340px] mx-auto">
        {/* TOP SECTION: LOGO & LINKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-16">
          {/* LOGO & SOCIAL ICON */}
          <div className="lg:col-span-3 flex flex-col items-start gap-6">
            <div className="flex items-center gap-2">
              <img
                src={logoSvg}
                alt="City Online Logo"
                className="h-8 w-auto object-contain"
              />
            </div>

            <div className="flex items-center gap-3"></div>
          </div>

          {/* QUICK LINKS  */}
          <div className="lg:col-span-2 lg:ml-10 flex flex-col gap-4">
            <h4
              style={{
                color: "#FFF",
                fontSize: "18px",
                fontWeight: "500",
                lineHeight: "130%",
                letterSpacing: "0.54px",
              }}
              className="mb-1"
            >
              Quick links
            </h4>
            <ul className="flex flex-col gap-3 font-light">
              <li>
                <a
                  href="#services"
                  className="hover:text-gray-300 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-gray-300 transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  className="hover:text-gray-300 transition-colors"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="hover:text-gray-300 transition-colors"
                >
                  Packages
                </a>
              </li>
              <li>
                <a
                  href="#billpay"
                  className="hover:text-gray-300 transition-colors"
                >
                  Bill Pay
                </a>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4
              style={{
                color: "#FFF",
                fontSize: "18px",
                fontWeight: "500",
                lineHeight: "130%",
                letterSpacing: "0.54px",
              }}
              className="mb-1"
            >
              Company
            </h4>
            <ul className="flex flex-col gap-3 font-light">
              <li>
                <a
                  href="#about"
                  className="hover:text-gray-300 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-gray-300 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#coverage"
                  className="hover:text-gray-300 transition-colors"
                >
                  Coverage Area
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:text-gray-300 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#career"
                  className="hover:text-gray-300 transition-colors"
                >
                  Career
                </a>
              </li>
            </ul>
          </div>

          {/* LEGAL */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4
              style={{
                color: "#FFF",
                fontSize: "18px",
                fontWeight: "500",
                lineHeight: "130%",
                letterSpacing: "0.54px",
              }}
              className="mb-1"
            >
              Legal
            </h4>
            <ul className="flex flex-col gap-3 font-light">
              <li>
                <a
                  href="#privacy"
                  className="hover:text-gray-300 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  className="hover:text-gray-300 transition-colors"
                >
                  Terms and conditions
                </a>
              </li>
              <li>
                <a
                  href="#license"
                  className="hover:text-gray-300 transition-colors"
                >
                  License
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT US */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4
              style={{
                color: "#FFF",
                fontSize: "18px",
                fontWeight: "500",
                lineHeight: "130%",
                letterSpacing: "0.54px",
              }}
              className="mb-1"
            >
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3 font-light">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-xs" /> <span>+88014040005268</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-xs" /> <span>+8809611699533</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-xs" />{" "}
                <a href="mailto:support@cityonline-bd.net">
                  support@cityonline-bd.net
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-xs mt-1" />
                <span className="flex flex-col leading-relaxed">
                  <span className="whitespace-nowrap">
                    House #43(1st Floor), Road #18, Sector #7,
                  </span>
                  <span className="whitespace-nowrap">
                    Uttara, Dhaka - 1230
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* DIVIDER LINE */}
        <div className="w-full h-[1px] bg-[#0D3C82] mb-8"></div>
        <div className="text-center text-[14px]">
          Copyright © 2023 by Marketorr. All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
