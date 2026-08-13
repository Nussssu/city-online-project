import speedometerSvg from "./assets/speedometer.svg";

const SpeedTestSection = () => {
  return (
    <section className="w-full bg-[#15151e] text-[#F4F4F4] pt-24 pb-8 px-4 flex flex-col items-center justify-center select-none overflow-hidden font-['DM_Sans']">
      <div className="w-full max-w-[1280px] flex flex-col items-center justify-center relative">
        {/* --- HEADER TITLE & PARAGRAPH --- */}
        <div className="w-full max-w-[921px] flex flex-col items-center text-center mb-6 justify-center">
          <h2 className="text-3xl md:text-[48px] font-bold tracking-[0.96px] leading-[130%] mb-3 font-['Metuo'] text-center">
            <span className="text-[#F4F4F4]">Test The </span>
            <span className="text-[var(--Yellow-yellow-500,#FABA21)]">
              Speed
            </span>
          </h2>
          <p className="w-full text-[#F4F4F4]/80 text-xs sm:text-sm md:text-base font-normal leading-relaxed text-center font-['DM_Sans']">
            Aenean quis dolor vel neque posuere varius at sed elit. Vivamus
            consequat, nisl ut laoreet porttitor, turpis nulla euismod libero,
            id varius erat tortor at massa. Maecenas a venenatis magna, non
            consectetur purus.
          </p>
        </div>

        {/* --- DASHBOARD GRID LAYOUT --- */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)_280px] gap-4 lg:gap-6 items-center justify-center max-w-[1100px] mx-auto">
          {/* LEFT METRICS COLUMN */}
          <div className="flex flex-col gap-8 text-left w-full max-w-[280px] justify-self-center lg:justify-self-end order-2 lg:order-1">
            {/* Download */}
            <div className="flex flex-col items-start gap-1">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="8 12 12 16 16 12" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] text-base font-medium font-['DM_Sans']">
                Download
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#F4F4F4] font-['DM_Sans']">
                  55
                </span>
                <span className="text-[#8E93A2] text-base font-medium font-['DM_Sans']">
                  mbps
                </span>
              </div>
            </div>

            {/* Upload */}
            <div className="flex flex-col items-start gap-1">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="16 12 12 8 8 12" />
                  <line x1="12" y1="16" x2="12" y2="8" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] text-base font-medium font-['DM_Sans']">
                Upload
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#F4F4F4] font-['DM_Sans']">
                  60
                </span>
                <span className="text-[#8E93A2] text-base font-medium font-['DM_Sans']">
                  mbps
                </span>
              </div>
            </div>

            {/* Provider */}
            <div className="flex flex-col items-start gap-1 mt-2">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] font-medium text-lg leading-snug font-['DM_Sans']">
                City Online Ltd.
              </span>
              <span className="text-[#8E93A2] text-sm tracking-wide font-medium font-['DM_Sans']">
                378.2917.299
              </span>
            </div>
          </div>

          {/* CENTER SPEEDOMETER CONTAINER */}
          <div className="relative w-[520px] h-[520px] sm:w-[580px] sm:h-[580px] flex items-center justify-center my-0 order-1 lg:order-2 shrink-0 justify-self-center">
            <img
              src={speedometerSvg}
              alt="Speedometer"
              className="w-full h-full max-w-none object-contain pointer-events-none absolute inset-0"
            />

            {/* BUTTON */}
            <button
              type="button"
              className="absolute bottom-12 left-1/2 -translate-x-1/2 p-[2px] inline-flex items-center justify-center overflow-hidden rounded-[60px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out z-20 cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[60px] transition-opacity duration-500 group-hover:opacity-0"></span>
              <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>

              <span className="relative w-auto h-auto px-[42px] py-[20px] transition-colors duration-300 ease-out bg-[#15151e] group-hover:bg-[#1E2E4A] rounded-[58px] flex items-center justify-center">
                <span className="relative text-[#FFFFFF] text-lg sm:text-xl font-bold tracking-wider uppercase font-['DM_Sans',sans-serif]">
                  START
                </span>
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 text-left w-full max-w-[280px] justify-self-center lg:justify-self-start lg:items-end lg:text-right order-3">
            {/* Ping */}
            <div className="flex flex-col items-start lg:items-end gap-1">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] text-base font-medium font-['DM_Sans']">
                Ping
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#F4F4F4] font-['DM_Sans']">
                  5
                </span>
                <span className="text-[#8E93A2] text-base font-medium font-['DM_Sans']">
                  ms
                </span>
              </div>
            </div>

            {/* Jitter */}
            <div className="flex flex-col items-start lg:items-end gap-1">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] text-base font-medium font-['DM_Sans']">
                Jitter
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl sm:text-6xl font-bold tracking-tight text-[#F4F4F4] font-['DM_Sans']">
                  3
                </span>
                <span className="text-[#8E93A2] text-base font-medium font-['DM_Sans']">
                  ms
                </span>
              </div>
            </div>

            {/* Network Info */}
            <div className="flex flex-col items-start lg:items-end gap-1 mt-2">
              <div className="w-6 h-6 mb-1 flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F4F4F4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <span className="text-[#F4F4F4] font-medium text-lg leading-snug font-['DM_Sans']">
                Bangla Trac
              </span>
              <span className="text-[#F4F4F4] text-sm font-medium font-['DM_Sans']">
                Communications Ltd.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpeedTestSection;
