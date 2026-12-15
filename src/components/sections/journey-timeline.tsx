"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SAMPLE_CARS } from "@/constants/site";
import { DEAL_SUMMARY_RECORDS, JOURNEY_STAGES } from "@/data/journey";

export function JourneyTimeline() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [openStages, setOpenStages] = useState<boolean[]>(() =>
    JOURNEY_STAGES.map(() => false)
  );

  const eventRefs = useRef<(HTMLLIElement | null)[]>([]);
  const openBeforePrintRef = useRef<boolean[]>([]);
  const openStagesRef = useRef(openStages);
  openStagesRef.current = openStages;

  const refreshActiveStage = useCallback(() => {
    const edge = Math.min(window.innerHeight * 0.45, 390);
    let idx = 0;
    eventRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top <= edge) {
        idx = i;
      }
    });
    setCurrentIdx(idx);
  }, []);

  useEffect(() => {
    document.body.classList.add("journey-page");
    return () => {
      document.body.classList.remove("journey-page");
    };
  }, []);

  useEffect(() => {
    let queued = false;
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          refreshActiveStage();
        });
      }
    };

    refreshActiveStage();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);

    const handleBeforePrint = () => {
      openBeforePrintRef.current = [...openStagesRef.current];
      setOpenStages(JOURNEY_STAGES.map(() => true));
    };

    const handleAfterPrint = () => {
      setOpenStages(
        JOURNEY_STAGES.map((_, i) => Boolean(openBeforePrintRef.current[i]))
      );
      queue();
    };

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, [refreshActiveStage]);

  const allOpen = openStages.every(Boolean);
  const activeStage = JOURNEY_STAGES[currentIdx] ?? JOURNEY_STAGES[0];

  const toggleAll = () => {
    const next = !allOpen;
    setOpenStages(JOURNEY_STAGES.map(() => next));
  };

  return (
    <div className="container jr-sheet w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto grid grid-cols-[37%_minmax(0,1fr)] max-[980px]:grid-cols-[36%_minmax(0,1fr)] max-[760px]:block gap-[8%] max-[980px]:gap-[5%] items-start pb-[clamp(66px,6.3vw,108px)] max-[760px]:pb-[55px]">
      <aside
        className="jr-aside sticky top-[calc(var(--head)+33px)] max-[760px]:static"
        aria-label="Sample vehicle"
      >
        <div className="jr-summary rounded-[20px] overflow-hidden bg-[#0e1d31] text-white shadow-[0_14px_39px_#10294415]">
          <div className="jr-visual jr-visual-overlay relative isolate overflow-hidden bg-[#132334] text-white min-h-0 aspect-[1.48] max-[760px]:aspect-[2.1]">
            <img
              className="jr-photo absolute inset-0 w-full h-full object-cover object-[50%_48%] -z-[2]"
              src="/images/stock-0.webp"
              alt="Graphite BMW M4 Competition in the showroom"
              width={768}
              height={512}
            />
            <div className="jr-identity absolute bottom-0 left-0 right-0 p-[6.5%] pb-[5%] max-[760px]:py-[5%] max-[760px]:px-[6%]">
              <span className="block text-[0.875rem] max-[760px]:text-[0.83rem] tracking-[-0.01em] mb-[5px] text-[#edf3fc]">
                Sample vehicle · Stock #Z2418
              </span>
              <strong className="text-[clamp(1.25rem,1.87vw,1.8rem)] max-[355px]:text-[1.07rem] tracking-[-0.042em] leading-[1.3]">
                {SAMPLE_CARS[0]}
              </strong>
            </div>
          </div>

          <div className="jr-aside-body py-[6%] px-[6.5%] pb-[7%] border-t border-[#ffffff24] max-[760px]:py-[13px] max-[760px]:px-[6%]">
            <div className="jr-aside-caption flex items-center justify-between text-[0.875rem] text-[#bdc9d9] max-[760px]:hidden">
              <b className="text-white">September 2026</b>
              <span>Sample deal</span>
            </div>

            <div
              className="jr-indicators flex items-center gap-[5px] mt-[5px] mb-[12px] max-[760px]:hidden"
              aria-label="Journey progress"
            >
              {JOURNEY_STAGES.map((stage, i) => (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  aria-label={`Go to ${stage.tabLabel}`}
                  title={stage.tabLabel}
                  aria-current={i === currentIdx ? "step" : undefined}
                  className={`jr-indicator-link flex-1 py-[10px] ${
                    i < currentIdx ? "is-past" : ""
                  }`}
                />
              ))}
            </div>

            <div className="jr-aside-stats flex items-start justify-between gap-[14px] max-[760px]:hidden">
              <div>
                <small className="text-[0.875rem] text-[#bdc9d9]">Vehicle status</small>
                <strong
                  id="jr-flag"
                  className="text-[clamp(1.04rem,1.35vw,1.3rem)] tracking-[-0.034em] leading-[1.25] block mt-[4px]"
                >
                  {activeStage.status}
                </strong>
              </div>
              <div className="text-right">
                <small id="jr-metric" className="text-[0.875rem] text-[#bdc9d9]">
                  {activeStage.metricLabel}
                </small>
                <strong
                  id="jr-amount"
                  className="text-[clamp(1.04rem,1.35vw,1.3rem)] tracking-[-0.034em] leading-[1.25] block mt-[4px]"
                >
                  {activeStage.metricValue}
                </strong>
              </div>
            </div>

            <a
              className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-white hover:text-[#ff9d88] mt-[25px] max-[760px]:mt-0 text-[0.95rem] max-[760px]:text-[0.9rem] underline underline-offset-[5px] decoration-[#ff7259]"
              href="#deal-summary"
            >
              See the deal breakdown
            </a>
          </div>
        </div>

        <button
          type="button"
          className="jr-print flex items-center mt-[16px] mx-auto py-[9px] px-[13px] gap-[8px] text-[#51647c] hover:text-[#c43922] text-[0.94rem] font-bold max-[760px]:hidden"
          onClick={() => window.print()}
        >
          <Icon name="print" />
          Print journey
        </button>
      </aside>

      <div className="jr-history">
        <div className="jr-overline flex items-center justify-between pb-[22px] gap-[10px] max-[760px]:mt-[30px]">
          <b className="text-[1.15rem] max-[760px]:text-[1.06rem] max-[355px]:text-[0.82rem] tracking-[-0.03em]">
            Vehicle timeline
          </b>
          <button
            type="button"
            id="jr-toggle"
            aria-expanded={allOpen}
            onClick={toggleAll}
            className="text-[#b73a20] font-bold text-[0.95rem] max-[760px]:text-[0.89rem] max-[355px]:text-[0.82rem] tracking-[-0.015em] hover:underline"
          >
            {allOpen ? "Collapse all records" : "Expand all records"}
          </button>
        </div>

        <ol className="m-0 p-0 list-none">
          {JOURNEY_STAGES.map((stage, i) => {
            const isCurrent = i === currentIdx;
            const isPast = i < currentIdx;
            const isOpen = openStages[i];
            return (
              <li
                key={stage.id}
                ref={(el) => {
                  eventRefs.current[i] = el;
                }}
                className={`jr-event grid grid-cols-[48px_minmax(0,1fr)] max-[760px]:grid-cols-[38px_minmax(0,1fr)] gap-[24px] max-[980px]:gap-[17px] max-[760px]:gap-[15px] relative scroll-mt-[32px] ${
                  isCurrent ? "is-current" : ""
                } ${isPast ? "is-past" : ""}`}
                id={stage.id}
              >
                <div
                  className={`jr-event-icon relative grid place-items-center w-[48px] h-[48px] max-[760px]:w-[38px] max-[760px]:h-[38px] rounded-full text-[1.14rem] max-[760px]:text-[1rem] transition-[background,color] duration-300 ${
                    isCurrent
                      ? "bg-[#ec4d31] text-white border border-transparent shadow-[0_0_0_6px_#fff1ed]"
                      : isPast
                      ? "bg-[#dff6f2] text-[#06776b] border border-transparent"
                      : "text-[#485e7b] bg-[#edf2f8] border border-[#dfe7ef]"
                  }`}
                >
                  <Icon name={stage.icon} />
                </div>

                <article className="pt-[4px] pb-[35px] max-[760px]:pb-[22px]">
                  <div className="jr-date flex items-center gap-[12px] tracking-[0.02em] text-[0.875rem] max-[760px]:text-[0.82rem] text-[#526579] font-bold leading-[1.5]">
                    <span>{stage.date}</span>
                    <span className="border-l border-[#c9d5df] pl-[12px] leading-[1.1]">
                      {stage.tabLabel}
                    </span>
                  </div>
                  <h2 className="text-[clamp(1.46rem,2.2vw,2.05rem)] max-[760px]:text-[1.42rem] tracking-[-0.044em] leading-[1.16] mt-[9px] mb-[12px] max-[760px]:mb-[9px] max-[760px]:[text-wrap:pretty] font-bold">
                    {stage.title}
                  </h2>
                  <p className="text-[1.03rem] max-[760px]:text-[1rem] leading-[1.61] tracking-[-0.012em] text-[var(--p)]">
                    {stage.description}
                  </p>

                  <details
                    className="mt-[8px]"
                    open={isOpen}
                    onToggle={(e) => {
                      const nextOpen = (e.currentTarget as HTMLDetailsElement).open;
                      setOpenStages((prev) =>
                        prev.map((val, idx) => (idx === i ? nextOpen : val))
                      );
                    }}
                  >
                    <summary className="jr-summary-toggle inline-flex items-center gap-[8px] text-[#354962] hover:text-[var(--action)] py-[7px] pr-[3px] pl-0 text-[0.94rem] tracking-[-0.01em] font-bold">
                      {isOpen ? "Hide records" : "View records"}
                    </summary>
                    <dl className="jr-records m-0 mt-[9px] bg-[#f3f6fa] rounded-[12px] py-[5px] px-[20px] max-[760px]:px-[12px] text-[#3e4f63]">
                      {stage.records.map((rec) => (
                        <div
                          key={rec.label}
                          className="flex items-center justify-between gap-[12px] tracking-[-0.02em] py-[12px] max-[760px]:py-[10px] text-[1rem] max-[760px]:text-[0.89rem] leading-[1.45] border-t border-[#dce4ec] first:border-t-0"
                        >
                          <dt>{rec.label}</dt>
                          <dd className="m-0 text-right text-[#14263c] font-bold">
                            {rec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="jr-links flex items-center gap-[10px_18px] mt-[17px] flex-wrap">
                      {stage.links.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          className="flex items-center gap-[6px] text-[#bd3c23] text-[0.93rem] font-bold tracking-[-0.02em] no-underline hover:underline hover:underline-offset-[4px]"
                        >
                          <Icon name={lnk.icon} className="w-[18px] h-[18px]" />
                          {lnk.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                </article>
              </li>
            );
          })}
        </ol>

        <section
          className="jr-money p-[6%] max-[760px]:py-[22px] max-[760px]:px-[18px] bg-[#f1f5fa] border border-[#dae4ee] rounded-[18px] scroll-mt-[24px]"
          id="deal-summary"
        >
          <div className="label flex items-center text-[0.875rem] max-[760px]:text-[0.775rem] max-[760px]:tracking-[0.08em] font-bold tracking-[0.115em] uppercase gap-[10px] text-[#d73c26] mb-[14px]">
            Deal #D2418 · Sample figures in CAD
          </div>
          <h2 className="text-[clamp(1.46rem,2.2vw,2.05rem)] tracking-[-0.044em] leading-[1.16] font-bold">
            Where the gross comes from.
          </h2>
          <dl className="mt-[26px] mb-[22px] max-[760px]:my-[18px]">
            {DEAL_SUMMARY_RECORDS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex items-center justify-between text-[1rem] max-[760px]:text-[0.965rem] leading-[1.38] gap-[20px] py-[10px] border-b border-[#dbe4ee] tracking-[-0.018em] ${
                  idx === 2 ? "font-bold" : ""
                } ${
                  idx === 6
                    ? "font-bold text-[#046d5e] text-[1.15rem] border-t border-t-[#98c3bd]"
                    : ""
                }`}
              >
                <dt>{item.label}</dt>
                <dd
                  className={`m-0 text-right font-bold ${
                    idx === 6 ? "text-inherit" : "text-[#14263c]"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-[0.95rem] leading-[1.61] tracking-[-0.012em] text-[var(--p)]">
            The front end is the selling price less the vehicle cost. The back end comes from financing and products. Total gross is shown before commission and overhead.
          </p>
        </section>
      </div>
    </div>
  );
}
