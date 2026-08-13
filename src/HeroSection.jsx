import { useState } from "react";

import heroIllustration from "./assets/hero-illustration.svg";
import connectionMap from "./assets/connection-map.svg";

const HeroSection = () => {
  const [activeCardId, setActiveCardId] = useState(null);

  const featureCards = [
    {
      id: 1,
      title: "Hot Deals",
      icon: (
        <div className="relative w-[38px] h-[43px] shrink-0 flex items-center justify-center">
          <svg
            width="42"
            height="46"
            viewBox="0 0 42 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[38px] h-[43px] absolute left-0 top-0"
          >
            <path
              d="M28.5938 7.289C32.6185 9.08747 35.9042 12.2125 37.902 16.142C39.8999 20.0715 40.4889 24.5676 39.5706 28.8791C38.6524 33.1907 36.2825 37.0566 32.8569 39.831C29.4313 42.6055 25.1574 44.1205 20.7492 44.123C16.9785 44.1228 13.291 43.0153 10.1442 40.9379C6.99749 38.8604 4.53014 35.9046 3.04847 32.4373C1.5668 28.9699 1.13606 25.1438 1.80972 21.4338C2.48338 17.7239 4.23176 14.2934 6.83784 11.5683C8.63372 14.076 11.0034 16.1178 13.7492 17.523C13.7973 14.4398 14.5251 11.4052 15.8806 8.63554C17.2362 5.86591 19.1862 3.42948 21.5915 1.5C23.4273 3.96211 25.8281 5.94678 28.5915 7.28667L28.5938 7.289Z"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            width="21"
            height="21"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[17px] h-[17px] absolute left-2.5 top-[18px]"
          >
            <path
              d="M10.2512 18.923C12.4711 18.9222 14.6077 18.0776 16.2282 16.5604C17.8487 15.0432 18.832 12.9668 18.9788 10.7518C19.1256 8.53675 18.4251 6.34872 17.019 4.63088C15.613 2.91305 13.6066 1.79385 11.4062 1.5C8.99721 3.65558 7.40988 6.57956 6.91455 9.774C5.11712 9.33428 3.42523 8.54108 1.93755 7.44067C1.50554 8.75496 1.39133 10.153 1.60429 11.5199C1.81726 12.8869 2.35133 14.1839 3.16268 15.3045C3.97403 16.4251 5.03952 17.3373 6.27173 17.9663C7.50394 18.5953 8.86774 18.9232 10.2512 18.923Z"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 2,
      title: "Features",
      icon: (
        <div className="relative w-[38px] h-[43px] shrink-0 flex items-center justify-center">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.8335 11.6665L9.3335 15.1665L16.3335 8.1665"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.8335 28L9.3335 31.5L16.3335 24.5"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.8335 44.333L9.3335 47.833L16.3335 40.833"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24.5 28H50.1667"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24.5 44.333H50.1667"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24.5 11.6665H50.1667"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 3,
      title: "Packages",
      icon: (
        <div className="relative w-[38px] h-[43px] shrink-0 flex items-center justify-center">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M49 13.9998V46.6665C49 47.9042 48.5083 49.0912 47.6332 49.9663C46.758 50.8415 45.571 51.3332 44.3333 51.3332H11.6667C10.429 51.3332 9.242 50.8415 8.36683 49.9663C7.49167 49.0912 7 47.9042 7 46.6665V13.9998L14 4.6665H42L49 13.9998ZM7 13.9998H49"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M37.3332 23.333C37.3332 25.8084 36.3498 28.1823 34.5995 29.9327C32.8492 31.683 30.4752 32.6663 27.9998 32.6663C25.5245 32.6663 23.1505 31.683 21.4002 29.9327C19.6498 28.1823 18.6665 25.8084 18.6665 23.333"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 4,
      title: "Complaint box",
      icon: (
        <div className="relative w-[38px] h-[43px] shrink-0 flex items-center justify-center">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.6665 21H4.6665V49H51.3332V21H44.3332"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.6665 26.25L27.9998 38.5L44.3332 26.25M11.6665 26.25V7H44.3332V26.25M11.6665 26.25L4.6665 21M44.3332 26.25L51.3332 21M33.8332 22.1667L27.9998 28L22.1665 22.1667M27.9998 28V15.1667"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
    {
      id: 5,
      title: "Products",
      icon: (
        <div className="relative w-[38px] h-[43px] shrink-0 flex items-center justify-center">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.1669 21.6742L27.8153 28.5908M27.8153 28.5908L22.5262 36.4173L9.6927 31.3261L5.05957 29.488L10.1669 21.6742L27.8153 16.2495L45.8561 21.6742L50.9403 29.488L45.8561 31.4724L33.1866 36.4173L27.8153 28.5908ZM27.8153 28.5908L45.8561 21.6742M27.8153 28.5908V53.5795M9.6927 31.3261L9.69271 45.4202L27.8153 53.5795L45.8561 45.4202V31.4724"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M37.4375 9.58691L39.7214 5.48519M18.562 9.58691L16.2783 5.48519M28.2426 8.78529V2.42041"
              stroke="#1355B7"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-[#15151e] text-white select-none overflow-hidden">
      <section className="w-full max-w-[1280px] mx-auto px-4 py-12 flex flex-col items-center">
        {/* --- 1. MAIN HERO HEADER --- */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-[#e7eef8] font-['Metuo']">
            Connecting Bangladesh to a <br />
            <span>Faster Future</span>
          </h1>
        </div>

        {/* --- 2. HERO ILLUSTRATION --- */}
        <div className="relative w-full max-w-[700px] flex justify-center items-center my-4">
          <div className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
          <img
            src={heroIllustration}
            alt="Connecting Bangladesh Illustration"
            className="w-full h-auto object-contain relative z-10 drop-shadow-2xl"
          />
        </div>

        {/* --- 3. FEATURE CARD ROW --- */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-6 mb-16 w-full"
          onMouseLeave={() => setActiveCardId(null)}
        >
          {featureCards.map((card) => {
            const isActive = card.id === activeCardId;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveCardId(card.id)}
                className={`w-[216px] h-[89px] flex items-center justify-start gap-4 px-5 rounded-2xl cursor-pointer transition-all duration-300 ease-out bg-[#141f36] ${
                  isActive
                    ? "border-[2.5px] border-[#1355b7]"
                    : "border border-transparent"
                }`}
              >
                {card.icon}
                <span className="text-[#FFFFFF] text-center font-['DM_Sans'] text-[18px] font-medium leading-[130%] tracking-[0.54px]">
                  {card.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* --- 4. MAP & CONNECTION CONTENT --- */}
        <div className="w-full max-w-[1198px] flex flex-col items-center text-center mt-12">
          <div className="w-full h-auto flex justify-center items-center mb-6">
            <img
              src={connectionMap}
              alt="World Map Connection"
              className="w-full h-auto max-h-[380px] object-contain"
            />
          </div>

          {/* HEADING TITLE */}
          <div className="w-full max-w-[679px] mx-auto mt-6">
            <h2
              className="text-center font-['Metuo'] font-bold text-[40px] leading-[130%] tracking-[0.96px]"
              style={{ color: "#FFFFFF" }}
            >
              Let<span className="font-sans">'</span>s Get Your{" "}
              <span style={{ color: "#FABA24" }}>Connection</span>
            </h2>
          </div>

          {/* PARAGRAPH TEXT WITH EXACT STYLING */}
          <div className="w-full max-w-[1047px] mx-auto mt-4 mb-8 px-2">
            <p className="text-[#F4F4F4] text-center font-['DM_Sans'] text-[16px] font-normal leading-[130%] tracking-[0.32px]">
              Etiam sed diam egestas, ullamcorper nisl nec, porta arcu. Nam id
              dui eu nulla condimentum cursus. Vivamus nisi velit, mollis sit
              amet sagittis a, semper eu turpis. Interdum et malesuada fames ac
              ante ipsum primis in faucibus. Aenean quis dolor vel neque posuere
              varius at sed elit. Vivamus consequat, nisl ut laoreet porttitor,
              turpis nulla euismod libero, id varius erat tortor at massa.
              Maecenas a venenatis magna, non consectetur purus. Quisque commodo
              est a turpis eleifend condimentum.
            </p>
          </div>

          {/* GRADIENT BUTTON */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              className="relative p-[1.5px] inline-flex items-center justify-center overflow-hidden rounded-[52px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] transition-opacity duration-500 group-hover:opacity-0"></span>
              <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
              <span className="relative w-[180px] sm:w-[206px] h-[48px] sm:h-[55px] px-[24px] sm:px-[30px] py-[12px] sm:py-[14px] transition-all duration-300 ease-out bg-[#1E1E1E] group-hover:bg-[#1B2A4A] rounded-[50px] flex items-center justify-center">
                <span className="relative text-[#a1a1a5] font-['DM_Sans'] text-base sm:text-[18px] leading-[130%] font-medium tracking-wide transition-colors duration-300 ease-out">
                  Get Connection
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
