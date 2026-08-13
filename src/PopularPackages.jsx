import { useState } from "react";

// Icons Components
const ClockIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1355b7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const NetworkIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1355b7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" />
  </svg>
);

const RefreshIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1355b7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M21.5 2v6h-6" />
    <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const GearIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1355b7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1355b7"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const PopularPackages = () => {
  const [activePackageId, setActivePackageId] = useState(1);

  const packages = [
    { id: 1, name: "PRIMARY", speed: "10", price: "800" },
    { id: 2, name: "SILVER", speed: "15", price: "1000" },
    { id: 3, name: "GOLD", speed: "20", price: "1200" },
    { id: 4, name: "PLATINUM", speed: "50", price: "3000" },
  ];

  return (
    <section className="w-full bg-[#15151e] text-white py-16 px-4 sm:px-6 flex flex-col items-center justify-center font-sans select-none">
      <div className="w-full max-w-[1340px] flex flex-col items-center">
        {/* TITLE & PARAGRAPH CONTAINER */}
        <div className="w-[1113px] max-w-full flex flex-col items-center text-center mb-12">
          {/* SMALL TOP TITLE */}
          <p
            className="tracking-wide text-center"
            style={{
              fontFamily: "Metuo, sans-serif",
              fontSize: "24px",
              fontStyle: "normal",
              fontWeight: "300",
              lineHeight: "130%",
              letterSpacing: "0.48px",
              color: "#FFFFFF",
            }}
          >
            Still Confused<span className="font-sans">?</span>
          </p>

          {/* MAIN HEADING */}
          <h2
            className="mt-1 mb-4 text-center tracking-tight"
            style={{
              fontFamily: "Metuo, sans-serif",
              fontSize: "40px",
              fontStyle: "normal",
              fontWeight: "700",
              lineHeight: "130%",
              letterSpacing: "0.96px",
              color: "#FFFFFF",
            }}
          >
            Look at our Most{" "}
            <span style={{ color: "#faba24" }}>Popular Packages</span>
          </h2>

          {/* SUBTITLE PARAGRAPH */}
          <p
            className="text-center"
            style={{
              width: "1113px",
              maxWidth: "100%",
              color: "#f4f4f4",
              fontFamily: '"DM Sans", sans-serif',
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "130%",
              letterSpacing: "0.32px",
            }}
          >
            Aenean quis dolor vel neque posuere varius at sed elit. Vivamus
            consequat, nisl ut laoreet porttitor, turpis nulla euismod libero,
            id varius erat tortor at massa.Vivamus consequat, nisl ut laoreet
            porttitor, turpis nulla euismod libero, id varius erat tortor at
            massa
          </p>
        </div>

        {/* PACKAGE LIST CONTAINER */}
        <div className="w-full max-w-[1340px] flex flex-col gap-4">
          {packages.map((item) => {
            const isActive = activePackageId === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActivePackageId(item.id)}
                onClick={() => setActivePackageId(item.id)}
                style={{
                  width: "1340px",
                  maxWidth: "100%",
                  height: "211px",
                  borderColor: isActive ? "#1355b7" : "#0a2f65",
                  borderWidth: "2px",
                  borderStyle: "solid",
                }}
                className="relative w-full rounded-[18px] flex items-center justify-between transition-all duration-300 cursor-pointer box-border shadow-xl overflow-hidden bg-[#121c31]"
              >
                <div
                  className="absolute right-0 top-0 bottom-0 pointer-events-none z-0"
                  style={{ width: "317px", backgroundColor: "#10192c" }}
                ></div>

                {/* CONTENT LAYER */}
                <div className="relative z-10 w-full px-8 py-6 flex items-center justify-between">
                  {/* 1. PACKAGE NAME & SPEED */}
                  <div className="w-[220px] flex flex-col items-start shrink-0">
                    <span
                      className="uppercase mb-1"
                      style={{
                        color: "#ffffff",
                        fontFamily: '"DM Sans", sans-serif',
                        fontSize: "16px",
                        fontStyle: "normal",
                        fontWeight: "500",
                        letterSpacing: "0.32px",
                        lineHeight: "130%",
                      }}
                    >
                      {item.name}
                    </span>
                    <div className="flex items-baseline gap-1">
                      {/* SPEED NUMBER*/}
                      <span
                        style={{
                          color: "#faba24",
                          fontFamily: '"DM Sans", sans-serif',
                          fontSize: "48px",
                          fontStyle: "normal",
                          fontWeight: "700",
                          lineHeight: "130%",
                          letterSpacing: "0.96px",
                        }}
                      >
                        {item.speed}
                      </span>
                      <span
                        style={{
                          color: "#f4f4f4",
                          fontFamily: "Metuo, sans-serif",
                          fontSize: "20px",
                          fontStyle: "normal",
                          fontWeight: "500",
                          lineHeight: "130%",
                        }}
                      >
                        mbps
                      </span>
                    </div>
                  </div>

                  {/* 2. FEATURES GRID */}
                  <div className="flex-1 grid grid-cols-2 gap-x-8 px-8 text-sm">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-3">
                        <ClockIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          <span className="font-sans">24</span> HOURS UNLIMITED
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <NetworkIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          Fiver Optics Connectivity
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <RefreshIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          <span className="font-sans">99.9%</span> Uptime
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-3">
                        <GearIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          Value Added Services-Free
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircleIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          OTC-Negotiable
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircleIcon />
                        <span
                          style={{
                            fontFamily: '"DM Sans", sans-serif',
                            fontSize: "16px",
                            fontWeight: "400",
                            color: "#f4f4f4",
                          }}
                        >
                          <span className="font-sans">24/7</span> Customer Care
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 3. PRICE & BUTTON */}
                  <div className="w-[220px] flex flex-col items-end justify-center gap-3 shrink-0">
                    <div className="flex items-baseline gap-1">
                      {/* PRICE NUMBER */}
                      <span
                        style={{
                          color: "#faba24",
                          fontFamily: '"DM Sans", sans-serif',
                          fontSize: "36px",
                          fontStyle: "normal",
                          fontWeight: "700",
                          lineHeight: "130%",
                        }}
                      >
                        {item.price}
                      </span>
                      <span
                        style={{
                          color: "#faba24",
                          fontFamily: '"DM Sans", sans-serif',
                          fontSize: "14px",
                          fontStyle: "normal",
                          fontWeight: "500",
                          lineHeight: "130%",
                        }}
                      >
                        TK
                      </span>
                      <span
                        style={{
                          color: "#a1a1a5",
                          fontFamily: '"DM Sans", sans-serif',
                          fontSize: "14px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "130%",
                        }}
                      >
                        /mo
                      </span>
                    </div>

                    {/* BUTTON */}
                    <button
                      type="button"
                      className="relative p-[1.5px] inline-flex items-center justify-center overflow-hidden rounded-[52px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] transition-opacity duration-500 group-hover:opacity-0"></span>
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
                      <span className="relative w-[180px] sm:w-[206px] h-[48px] sm:h-[55px] px-[24px] sm:px-[30px] py-[12px] sm:py-[14px] transition-all duration-300 ease-out bg-[#10192c] group-hover:bg-[#1c2c4d] rounded-[50px] flex items-center justify-center">
                        <span className="relative text-[#a1a1a5] font-dm-sans text-base sm:text-[18px] leading-[130%] font-medium tracking-wide transition-colors duration-300 ease-out">
                          Get Connection
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PopularPackages;
