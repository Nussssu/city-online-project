import { useState } from "react";
import routerImg from "./assets/router.svg";

const ProductsSection = () => {
  const products = [
    {
      id: 1,
      title: "Tp-link Archer C20 Ac750 Dual Band Router",
      description:
        "Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at massa.Vivamus consequat...",
    },
    {
      id: 2,
      title: "DescriptionTp-link Archer c20 AC750 Dual Band...",
      description:
        "Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at massa.Vivamus consequat...",
    },
    {
      id: 3,
      title: "Tp-link Deco M9 Plus",
      description:
        "Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at massa.Vivamus consequat...",
    },
    {
      id: 4,
      title: "Tp-link Archer C6 Ac1200 Wireless Mu-mimo...",
      description:
        "Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at massa.Vivamus consequat...",
    },
  ];

  const [activeId, setActiveId] = useState(null);

  return (
    <section className="w-full bg-[#15151e] py-16 px-4 font-sans text-[#ffffff] select-none">
      <div className="max-w-[1340px] mx-auto flex flex-col items-center">
        {/* HEADING SECTION */}
        <div className="text-center max-w-[800px] mb-12">
          <h2 className="text-[40px] font-bold leading-tight mb-4 font-metuo">
            <span className="text-[#FABA21]">Products</span>{" "}
            <span className="text-[#ffffff]">at Your Support</span>
          </h2>
          <p className="text-[#f4f4f4] text-[15px] leading-[1.6] line-clamp-2">
            Aenean quis dolor vel neque posuere varius at sed elit. Vivamus
            consequat, nisl ut laoreet porttitor, turpis nulla euismod libero,
            id varius erat tortor at massa.Vivamus consequat, nisl ut laoreet
            porttitor, turpis nulla euismod libero, id varius erat tortor at
            massa
          </p>
        </div>

        {/* MAIN CONTENT GRID */}
        <div className="flex flex-col lg:flex-row gap-6 w-full justify-center items-center">
          {/* LEFT COLUMN: 4 BOXES */}
          <div className="w-full lg:w-[658px] h-[620px] flex flex-col justify-between">
            {products.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full h-[143px] rounded-lg p-5 flex items-center gap-4 cursor-pointer transition-all duration-300 border bg-[#0e1626] ${
                    isActive
                      ? "border-[#1355b7] shadow-lg shadow-[#1355b7]/10"
                      : "border-gray-800/40 hover:border-[#1355b7] hover:scale-[1.01]"
                  }`}
                >
                  {/* Icon Card Container */}
                  <div className="p-3 rounded-lg bg-[#16161f] shrink-0 w-[80px] h-[73px] flex items-center justify-center">
                    <svg
                      width="57"
                      height="49"
                      viewBox="0 0 57 49"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.8333 36.1673C14.8333 36.8745 14.5524 37.5528 14.0523 38.0529C13.5522 38.553 12.8739 38.834 12.1667 38.834C11.4594 38.834 10.7811 38.553 10.281 38.0529C9.78095 37.5528 9.5 36.8745 9.5 36.1673C9.5 35.4601 9.78095 34.7818 10.281 34.2817C10.7811 33.7816 11.4594 33.5006 12.1667 33.5006C12.8739 33.5006 13.5522 33.7816 14.0523 34.2817C14.5524 34.7818 14.8333 35.4601 14.8333 36.1673ZM22.8333 36.1673C22.8333 36.8745 22.5524 37.5528 22.0523 38.0529C21.5522 38.553 20.8739 38.834 20.1667 38.834C19.4594 38.834 18.7811 38.553 18.281 38.0529C17.781 37.5528 17.5 36.8745 17.5 36.1673C17.5 35.4601 17.781 34.7818 18.281 34.2817C18.7811 33.7816 19.4594 33.5006 20.1667 33.5006C20.8739 33.5006 21.5522 33.7816 22.0523 34.2817C22.5524 34.7818 22.8333 35.4601 22.8333 36.1673Z"
                        fill="#1355B7"
                      />
                      <path
                        d="M1.5 36.1673C1.5 31.138 1.5 28.626 3.06267 27.0633C4.62533 25.5006 7.13733 25.5006 12.1667 25.5006H44.1667C49.196 25.5006 51.708 25.5006 53.2707 27.0633C54.8333 28.626 54.8333 31.138 54.8333 36.1673C54.8333 41.1966 54.8333 43.7086 53.2707 45.2713C51.708 46.834 49.196 46.834 44.1667 46.834H12.1667C7.13733 46.834 4.62533 46.834 3.06267 45.2713C1.5 43.7086 1.5 41.1966 1.5 36.1673Z"
                        stroke="#1355B7"
                        stroke-width="3"
                      />
                      <path
                        d="M14.8332 25.5006L4.1665 6.83396M41.4998 25.5006L52.1665 6.83396M33.4998 36.1673H44.1665M41.9452 10.5593C40.8349 7.87783 38.9544 5.58586 36.5414 3.97329C34.1284 2.36072 31.2914 1.5 28.3892 1.5C25.4869 1.5 22.6499 2.36072 20.2369 3.97329C17.8239 5.58586 15.9434 7.87783 14.8332 10.5593"
                        stroke="#1355B7"
                        stroke-width="3"
                        stroke-linecap="round"
                      />
                      <path
                        d="M36.0734 13.922C35.5871 12.2617 34.5759 10.8038 33.1913 9.7666C31.8068 8.7294 30.1234 8.1688 28.3934 8.1688C26.6634 8.1688 24.98 8.7294 23.5954 9.7666C22.2109 10.8038 21.1997 12.2617 20.7134 13.922"
                        stroke="#1355B7"
                        stroke-width="3"
                        stroke-linecap="round"
                      />
                      <path
                        d="M31.0575 14.834C31.0575 15.5412 30.7765 16.2195 30.2764 16.7196C29.7763 17.2197 29.098 17.5006 28.3908 17.5006C27.6835 17.5006 27.0053 17.2197 26.5052 16.7196C26.0051 16.2195 25.7241 15.5412 25.7241 14.834C25.7241 14.1267 26.0051 13.4484 26.5052 12.9483C27.0053 12.4482 27.6835 12.1673 28.3908 12.1673C29.098 12.1673 29.7763 12.4482 30.2764 12.9483C30.7765 13.4484 31.0575 14.1267 31.0575 14.834Z"
                        fill="#1355B7"
                      />
                    </svg>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col justify-center overflow-hidden font-sans">
                    <h3 className="text-[#ffffff] text-[17px] font-semibold truncate mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[#9398a3] text-[13px] leading-[1.4] line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: FEATURED PRODUCT */}
          <div className="w-full lg:w-[658px] h-[620px] bg-[#0b111e] border border-gray-800/40 rounded-xl p-8 flex flex-col justify-between relative overflow-hidden font-sans">
            <div className="w-full h-[280px] flex items-center justify-center my-2">
              <img
                src={routerImg}
                alt="Featured Router"
                className="max-h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Content Details */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#ffffff] text-[22px] font-semibold leading-snug">
                Tp-link Archer C20 Ac750 Dual Band Mu-mimo Gigabit Router
              </h3>

              {/* Checklist Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-[14px]">
                {[
                  "Vivamus consequat",
                  "Vivamus consequat",
                  "Nisl ut laoreet porttitor, turpis",
                  "Euismod libero, id varius",
                  "Tortor at massa",
                ].map((text, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-[#9398a3]"
                  >
                    <svg
                      className="w-4 h-4 text-[#f4f4f4] shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{text}</span>
                  </div>
                ))}
              </div>

              {/* More Details Link */}
              <a
                href="#details"
                className="text-[#1355b7] text-[15px] font-medium flex items-center gap-1 hover:underline mt-2 w-fit"
              >
                More Details
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BUTTON */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            className="relative p-[2px] inline-flex items-center justify-center overflow-hidden rounded-[52px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out cursor-pointer"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] transition-opacity duration-500 group-hover:opacity-0"></span>
            <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>

            <span className="relative w-[180px] h-[52px] px-[30px] py-[14px] transition-colors duration-300 ease-out bg-[#16161F] group-hover:bg-[#1E2E4A] rounded-[50px] flex items-center justify-center">
              <span className="relative text-[#FFFFFF] text-center font-medium font-sans whitespace-nowrap">
                View All Products
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
