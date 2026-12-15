"use client";

import { useEffect, useState } from "react";
import { Icon, MapleLeafIcon } from "@/components/ui/icon";
import { SITE_CONFIG } from "@/constants/site";
import { HERO_PINS } from "@/data/home";

const PIN_POSITIONS = [
  "pin1 left-[54%] top-[38%] max-[980px]:left-[50%] max-[760px]:left-[25%] max-[760px]:top-[41%] min-[761px]:max-[1120px]:left-[51%] min-[761px]:max-[1120px]:top-[41%]",
  "pin2 left-[73%] top-[30%] max-[980px]:left-[67%] max-[760px]:left-[69%] max-[760px]:top-[30%] max-[365px]:left-[73%] max-[365px]:top-[29%]",
  "pin3 left-[81%] top-[58%] max-[980px]:left-[72%] max-[760px]:left-[74%] max-[760px]:top-[58%]",
];

export function HomeHero() {
  const [activePin, setActivePin] = useState<number>(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePin(-1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      className="hero hero-edge-fade relative isolate text-white bg-[#04090f] overflow-hidden"
      aria-labelledby="title"
    >
      <div className="hero-image hero-image-overlay absolute w-[min(108vw,1830px)] max-[980px]:w-[115vw] max-[760px]:w-full h-full max-[760px]:h-[65vw] top-0 max-[760px]:top-auto max-[760px]:bottom-0 left-1/2 max-[760px]:left-0 -translate-x-[43%] max-[980px]:-translate-x-[40%] max-[760px]:translate-x-0 -z-[2]">
        <img
          fetchPriority="high"
          src="/images/showroom.webp"
          alt="A graphite BMW M4 outside a glass-front dealership at dusk"
          className="w-full h-full object-cover object-[45%_52%] max-[980px]:object-[40%_50%] max-[760px]:object-[98%_50%]"
        />
      </div>

      <div className="container hero-inner w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto h-[clamp(530px,42vw,700px)] max-[980px]:h-[500px] max-[760px]:h-auto max-[760px]:min-h-0 flex items-center max-[760px]:items-start max-[760px]:pt-[52px] max-[380px]:pt-[40px] max-[760px]:pb-[calc(62vw+38px)]">
        <div className="hero-copy w-[56%] max-[980px]:w-[60%] max-[760px]:w-full relative z-[1] pointer-events-none [&>*]:pointer-events-auto [&>*]:w-fit">
          <div className="label canada flex items-center font-bold uppercase text-[#eceff2] tracking-[0.135em] text-[0.77rem] max-[760px]:text-[0.69rem] max-[760px]:tracking-[0.105em] gap-[10px] max-[760px]:gap-[7px] mb-[22px] max-[760px]:mb-[17px]">
            <MapleLeafIcon className="text-[var(--orange)] w-[20px] max-[760px]:w-[17px]" />
            Built for Canadian dealers
          </div>
          <h1
            id="title"
            className="text-[clamp(3.45rem,5.15vw,5.12rem)] max-[980px]:text-[5.65vw] max-[760px]:text-[clamp(2.43rem,10.8vw,4.4rem)] leading-[1.044] max-[760px]:leading-[1.055] tracking-[-0.064em] font-bold"
          >
            Your dealership.<br />One platform<span className="text-[var(--orange)]">.</span>
          </h1>
          <p className="max-w-[min(93%,26.6em)] max-[1180px]:max-w-[26em] max-[980px]:max-w-[23em] min-[761px]:max-[1120px]:max-w-[39vw] max-[760px]:max-w-[28em] text-[clamp(1.06rem,1.33vw,1.285rem)] max-[980px]:text-[1.025rem] leading-[1.53] max-[760px]:leading-[1.5] text-[#cad1db] mt-[24px] mb-[33px] max-[760px]:mt-[19px] max-[760px]:mb-[23px] tracking-[-0.015em] max-[760px]:[text-wrap:pretty]">
            Manage inventory, attract buyers and close deals in ZOP Dealer, from the auction purchase to the review after delivery.
          </p>
          <div className="flex items-center flex-wrap gap-[15px] max-[760px]:gap-[11px]">
            <a
              className="btn inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[9px] text-[1rem] max-[760px]:text-[0.95rem] leading-none min-h-[55px] max-[760px]:min-h-[50px] px-[27px] max-[760px]:px-[19px] max-[380px]:px-[15px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px] max-[760px]:gap-[8px]"
              href={SITE_CONFIG.demoUrl}
            >
              Book a demo
            </a>
            <a
              href="#journey"
              className="btn outline inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#0e151f66] hover:bg-[#ffffff1f] border border-[#ffffff65] hover:border-white hover:-translate-y-[2px] active:translate-y-0 rounded-[9px] text-[1rem] max-[760px]:text-[0.95rem] leading-none min-h-[55px] max-[760px]:min-h-[50px] px-[24px] max-[760px]:px-[19px] max-[380px]:px-[15px] backdrop-blur-[10px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px] max-[760px]:gap-[8px]"
            >
              Follow a vehicle
            </a>
          </div>
        </div>
      </div>

      <div
        className="markers pointer-events-none absolute w-[min(108vw,1830px)] max-[980px]:w-[115vw] max-[760px]:w-full h-full max-[760px]:h-[65vw] top-0 max-[760px]:top-auto max-[760px]:bottom-0 left-1/2 max-[760px]:left-0 -translate-x-[43%] max-[980px]:-translate-x-[40%] max-[760px]:translate-x-0"
        role="group"
        aria-label="Explore a sample vehicle"
      >
        {HERO_PINS.map((pin, idx) => {
          const isActive = activePin === idx;
          return (
            <button
              key={pin.id}
              type="button"
              aria-expanded={isActive}
              aria-label={`Example — ${pin.title}, ${pin.subtitle}`}
              onClick={() => setActivePin(isActive ? -1 : idx)}
              className={`pin-btn ${PIN_POSITIONS[idx]} w-[32px] h-[32px] max-[980px]:w-[26px] max-[980px]:h-[26px] max-[760px]:w-[25px] max-[760px]:h-[25px] absolute rounded-full border border-[#fff9] -translate-x-1/2 -translate-y-1/2 pointer-events-auto shadow-[0_0_0_6px_#ffffff27,0_1px_6px_#0004] max-[760px]:shadow-[0_0_0_5px_#ffffff27] backdrop-blur-[8px] grid place-content-center ${
                isActive
                  ? "bg-white text-[var(--ink)] z-[2]"
                  : "bg-[#10172066] text-white hover:bg-white hover:text-[var(--ink)]"
              }`}
            >
              {isActive && (
                <span
                  className={`pin-bubble bg-[linear-gradient(120deg,#18222eda,#09131fc7)] py-[13px] pr-[17px] pl-[14px] max-[760px]:py-[7px] max-[760px]:px-[10px] min-[761px]:max-[1120px]:py-[10px] min-[761px]:max-[1120px]:px-[12px] absolute border border-[#ffffff3d] rounded-[13px] max-[760px]:rounded-[9px] shadow-[0_10px_40px_#0004] flex items-center gap-[12px] max-[760px]:gap-[8px] min-[761px]:max-[1120px]:gap-[9px] bottom-[calc(100%+28px)] max-[760px]:bottom-[calc(100%+12px)] text-white whitespace-nowrap left-1/2 -translate-x-1/2 leading-[1.4] text-left backdrop-blur-[18px] ${
                    idx === 2 ? "max-[980px]:-ml-[60px]" : ""
                  }`}
                >
                  <span className="bg-[#1fada42b] text-[#69edda] rounded-[9px] p-[8px] max-[760px]:p-[5px] w-[39px] h-[39px] max-[760px]:w-[28px] max-[760px]:h-[28px] inline-flex items-center justify-center flex-none">
                    <Icon name={pin.icon} />
                  </span>
                  <span>
                    <strong className="block text-[0.935rem] min-[761px]:max-[1120px]:text-[0.87rem] max-[760px]:text-[0.785rem] font-bold">
                      {pin.title}
                    </strong>
                    <small className="block text-[0.81rem] min-[761px]:max-[1120px]:text-[0.77rem] max-[760px]:text-[0.75rem] max-[760px]:tracking-[-0.02em] max-[760px]:mt-0 text-[#e2e8ed] mt-[2px]">
                      {pin.subtitle}
                    </small>
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
