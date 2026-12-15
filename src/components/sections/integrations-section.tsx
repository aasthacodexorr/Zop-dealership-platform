"use client";

import { Icon } from "@/components/ui/icon";
import { useModals } from "@/components/common/modal-context";
import { INTEGRATIONS_FAQ } from "@/data/home";

export function IntegrationsSection() {
  const { openTour } = useModals();

  return (
    <section
      className="container split w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px] grid grid-cols-[38%_1fr] max-[980px]:grid-cols-[37%_1fr] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch gap-[9%] max-[980px]:gap-[6%] max-[760px]:gap-[32px] items-start"
      id="integrations"
    >
      <div className="left">
        <div className="label flex items-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:mb-[15px]">
          Integrations
        </div>
        <h2 className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold">
          Keep the tools <br className="max-[760px]:hidden" />
          you already use.
        </h2>
        <p className="text-[var(--p)] text-[1.1rem] max-[760px]:text-[1.05rem] leading-[1.65] tracking-[-0.015em] mt-[20px] max-[760px]:mt-[15px] max-w-[440px]">
          Move a deal between ZOP and Dealertrack, pull a CARFAX report or send inventory to your listing partners.
        </p>
        <button
          type="button"
          className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] mt-[24px]"
          onClick={() => openTour(3)}
        >
          <Icon name="play" />
          Explore a sample deal
        </button>
      </div>

      <div id="connections" className="details">
        {INTEGRATIONS_FAQ.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="border-b border-[#cdd5dd] first:border-t"
          >
            <summary className="faq-summary flex items-center justify-between gap-[17px] text-[1.17rem] max-[760px]:text-[1.05rem] font-bold tracking-[-0.03em] leading-[1.4] py-[25px] max-[760px]:py-[21px] hover:text-[var(--action)]">
              {item.question}
            </summary>
            <p className="text-[var(--p)] text-[1.02rem] leading-[1.65] tracking-[-0.015em] pr-[5%] pb-[26px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
