import { useState } from "react";

const TroubleshootSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "Proin rutrum tortor ac hendrerit condimentum?",
      answer:
        "Interdum et malesuada fames ac ante ipsum primis in faucibus. Aenean quis dolor vel neque posuere varius at sed elit. Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at quis dolor vel neque posuere neque posuere varius at sed massa.",
    },
    {
      question:
        "Phasellus non purus gravida, blandit urna sit amet, maximus felis?",
      answer:
        "Interdum et malesuada fames ac ante ipsum primis in faucibus. Aenean quis dolor vel neque posuere varius at sed elit. Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor.",
    },
    {
      question:
        "Vivamus sit amet justo tincidunt, fringilla sapien vehicula, tempus mi?",
      answer:
        "Sed sed iaculis ipsum, quis vulputate lectus. Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at quis dolor vel neque posuere neque posuere varius at sed massa.",
    },
    {
      question:
        "Proin tellus magna, vulputate quis mauris vel, cursus tincidunt augue?",
      answer:
        "Aenean quis dolor vel neque posuere varius at sed elit. Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at quis dolor vel neque posuere.",
    },
    {
      question: "Sed sed iaculis ipsum, quis vulputate lectus?",
      answer:
        "Interdum et malesuada fames ac ante ipsum primis in faucibus. Proin rutrum tortor ac hendrerit condimentum. Vivamus consequat, nisl ut laoreet porttitor.",
    },
    {
      question:
        "Suspendisse potenti. Vivamus ante justo, condimentum sit amet?",
      answer:
        "Aenean quis dolor vel neque posuere varius at sed elit. Vivamus consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id varius erat tortor at massa.",
    },
  ];

  return (
    <section className="w-full bg-[#15151e] text-[#F4F4F4] py-20 px-4 sm:px-6 flex flex-col items-center justify-center select-none font-['DM_Sans']">
      <div className="w-full max-w-[1112px] flex flex-col items-center">
        {/* HEADER 1 (ছোট করা হয়েছে: 28px) */}
        <p className="text-[#F4F4F4] text-center font-['Metuo'] font-[100] text-[28px] leading-[130%] tracking-normal">
          Facing Problems<span className="font-sans">?</span>
        </p>

        {/* HEADER 2 */}
        <h2
          className="text-center font-['Metuo'] font-bold text-[40px] leading-[130%] tracking-[0.96px] mt-1 mb-4"
          style={{ color: "#FFFFFF" }}
        >
          Let<span className="font-sans">'</span>s{" "}
          <span style={{ color: "#FABA24" }}>Troubleshoot</span>
        </h2>

        {/* SUBTITLE */}
        <p className="w-full max-w-[820px] text-center text-[#F4F4F4] text-xs md:text-sm leading-relaxed mb-12 font-['DM_Sans']">
          Aenean quis dolor vel neque posuere varius at sed elit. Vivamus
          consequat, nisl ut laoreet porttitor, turpis nulla euismod libero, id
          varius erat tortor at massa. Vivamus consequat, nisl ut laoreet
          porttitor, turpis nulla euismod libero, id varius erat tortor at massa
        </p>

        {/* LIST */}
        <div className="w-full flex flex-col gap-4 items-center">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                onClick={() => toggleAccordion(index)}
                style={{
                  backgroundColor: "#0E1626",
                }}
                className={`w-full max-w-[1112px] rounded-[10px] cursor-pointer transition-all duration-300 overflow-hidden border ${
                  isOpen
                    ? "border-[#1355B7] shadow-lg shadow-[#1355B7]/10"
                    : "border-[#0A2F65] hover:border-[#1355B7]/60"
                }`}
              >
                {/* Question Row */}
                <div className="relative w-full h-[79px] px-8 flex items-center justify-between">
                  <h3 className="text-[#FFFFFF] font-['DM_Sans'] text-lg font-medium tracking-[0.03em] leading-[1.3em]">
                    {item.question}
                  </h3>
                  <div className="shrink-0">
                    <svg
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-6 h-6 transform transition-transform duration-300 ${
                        isOpen
                          ? "rotate-0 stroke-[#B9B9BC]"
                          : "rotate-180 stroke-[#5C5C62]"
                      }`}
                    >
                      <path
                        d={
                          isOpen
                            ? "M21 16.5089L12 7.50394L3 16.5089"
                            : "M3 7.50432L12 16.5093L21 7.50432"
                        }
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {isOpen && (
                  <div className="px-8 pb-7 pt-0 relative">
                    <div className="w-full h-[2px] bg-[#142951] mb-7"></div>
                    <p className="text-[#9398A3] font-['DM_Sans'] text-base tracking-[0.02em] leading-[1.3em]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TroubleshootSection;
