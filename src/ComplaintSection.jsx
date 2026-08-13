import { ChevronsUpDown } from "lucide-react";

const ComplaintSection = () => {
  return (
    <section className="w-full bg-[#15151e] text-white py-20 px-4 sm:px-6 flex flex-col items-center justify-center select-none font-sans">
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
            Things are not getting right<span className="font-sans">?</span>
          </p>

          {/* MAIN HEADING  */}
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
            Put Your <span style={{ color: "#faba24" }}>Complaint</span> Here
          </h2>

          {/* SUBTITLE */}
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

        {/* ================= MAIN CONTAINER ================= */}
        <div
          className="relative rounded-[10px] p-[2px] overflow-hidden"
          style={{ width: "1112px", maxWidth: "100%", background: "#FABA21" }}
        >
          {/* Outer Border Frame */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[10px]"></span>

          {/* Inner Content Box */}
          <div className="relative w-full bg-[#141F36] rounded-[9px] p-8 sm:p-12 flex flex-col">
            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* ROW 1: Your Name & Contact No */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Your Name */}
                <div className="relative">
                  <label
                    className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "1.3em",
                      letterSpacing: "0.02em",
                    }}
                    className="w-full h-[70px] bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none px-4 focus:outline-none focus:border-[2px] focus:border-[#1355B7]"
                  />
                </div>

                {/* Contact No */}
                <div className="relative">
                  <label
                    className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                    }}
                  >
                    Contact No
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "1.3em",
                      letterSpacing: "0.02em",
                    }}
                    className="w-full h-[70px] bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none px-4 focus:outline-none focus:border-[2px] focus:border-[#1355B7]"
                  />
                </div>
              </div>

              {/* ROW 2: Email Address & Your Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email Address */}
                <div className="relative">
                  <label
                    className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder=""
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "1.3em",
                      letterSpacing: "0.02em",
                    }}
                    className="w-full h-[70px] bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none px-4 focus:outline-none focus:border-[2px] focus:border-[#1355B7]"
                  />
                </div>

                {/* Your Location */}
                <div className="relative">
                  <label
                    className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                    }}
                  >
                    Your Location
                  </label>
                  <input
                    type="text"
                    placeholder=""
                    style={{
                      color: "#FFF",
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "1.3em",
                      letterSpacing: "0.02em",
                    }}
                    className="w-full h-[70px] bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none px-4 focus:outline-none focus:border-[2px] focus:border-[#1355B7]"
                  />
                </div>
              </div>

              {/* ROW 3: Reason for Complaint */}
              <div className="relative">
                <label
                  className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                  style={{ color: "#FFF", fontFamily: '"DM Sans", sans-serif' }}
                >
                  Reason for Complaint
                </label>
                <div className="relative flex items-center">
                  <select
                    style={{
                      color: "#737378",
                      fontFamily: '"DM Sans", sans-serif',
                      fontSize: "16px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "1.3em",
                      letterSpacing: "0.02em",
                    }}
                    className="w-full h-[70px] bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none px-4 focus:outline-none focus:border-[2px] focus:border-[#1355B7] appearance-none cursor-pointer"
                  >
                    <option
                      value=""
                      style={{
                        color: "#737378",
                        backgroundColor: "#121C31",
                        fontSize: "16px",
                      }}
                    >
                      Vivamus consequat, nisl ut laoreet porttitor, turpis nulla
                      euismod
                    </option>
                    <option
                      value="slow_speed"
                      style={{
                        color: "#FFF",
                        backgroundColor: "#121C31",
                        fontSize: "16px",
                      }}
                    >
                      Slow Internet Speed
                    </option>
                    <option
                      value="disconnection"
                      style={{
                        color: "#FFF",
                        backgroundColor: "#121C31",
                        fontSize: "16px",
                      }}
                    >
                      Frequent Disconnection
                    </option>
                    <option
                      value="billing"
                      style={{
                        color: "#FFF",
                        backgroundColor: "#121C31",
                        fontSize: "16px",
                      }}
                    >
                      Billing Issue
                    </option>
                  </select>
                  <div className="absolute right-4 pointer-events-none text-[#A1A1A5]">
                    <ChevronsUpDown size={18} />
                  </div>
                </div>
              </div>

              {/* ROW 4: Your Complaint */}
              <div className="relative">
                <label
                  className="absolute -top-2.5 left-4 bg-[#141F36] px-1 text-xs font-light z-10"
                  style={{ color: "#FFF", fontFamily: '"DM Sans", sans-serif' }}
                >
                  Your Complaint
                </label>
                <textarea
                  rows={4}
                  placeholder=""
                  style={{
                    height: "141px",
                    color: "#FFF",
                    fontFamily: '"DM Sans", sans-serif',
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "1.3em",
                    letterSpacing: "0.02em",
                  }}
                  className="w-full bg-[#121C31] border-[0.5px] border-[#1355B7] rounded-none p-4 pt-6 focus:outline-none focus:border-[2px] focus:border-[#1355B7] resize-none"
                ></textarea>
              </div>

              {/* ================= SUBMIT BUTTON ================= */}
              <div className="flex justify-center mt-4">
                <button
                  type="submit"
                  className="relative p-[1.5px] inline-flex items-center justify-center overflow-hidden rounded-[52px] group focus:outline-none outline-none active:scale-95 transition-all duration-300 ease-out cursor-pointer"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] transition-opacity duration-500 group-hover:opacity-0"></span>
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-tl from-[#FABA21] via-[#7B8B9A] to-[#1B64F2] rounded-[52px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
                  <span className="relative w-[180px] sm:w-[206px] h-[48px] sm:h-[55px] px-[24px] sm:px-[30px] py-[12px] sm:py-[14px] bg-[#10192c] group-hover:bg-[#1c2c4d] rounded-[50px] flex items-center justify-center">
                    <span className="relative text-[#f4f4f4] font-dm-sans text-base sm:text-[18px] font-medium tracking-wide">
                      Send Complaint
                    </span>
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplaintSection;
