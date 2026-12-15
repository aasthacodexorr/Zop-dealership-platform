"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, RacerCarSvg } from "@/components/ui/icon";
import { SAMPLE_CARS } from "@/constants/site";
import { JOURNEY_STAGES } from "@/data/journey";

export function VehicleJourneySection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const playBtnRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endIndex = JOURNEY_STAGES.length - 1;

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const selectStage = useCallback(
    (index: number, focus = false) => {
      setActive(index);
      if (focus) {
        tabRefs.current[index]?.focus({ preventScroll: true });
      }
      if (index === endIndex) {
        stop();
      }
    },
    [endIndex, stop]
  );

  const togglePlay = () => {
    if (playing) {
      stop();
      return;
    }
    if (active === endIndex) {
      setActive(0);
    }
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = prev + 1;
        if (next >= endIndex) {
          stop();
          return endIndex;
        }
        return next;
      });
    }, 6200);

    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, endIndex, stop]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && sectionRef.current) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) stop();
      });
      observer.observe(sectionRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [stop]);

  const playLabel = playing
    ? "Pause journey"
    : active === endIndex
    ? "Replay journey"
    : active === 0
    ? "Play journey"
    : "Resume journey";

  const travelPct = `${(100 * active) / endIndex}%`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="jr-title"
      className="journey overflow-x-clip bg-[#f7f9fb] border-b border-[#e6ebef] isolate"
      id="journey"
      onKeyDown={(e) => {
        if (e.key === "Escape") stop();
      }}
      onFocusCapture={(e) => {
        if (playing && e.target !== playBtnRef.current) {
          stop();
        }
      }}
    >
      <div className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(54px,5.1vw,85px)] pb-[clamp(58px,5.6vw,88px)] max-[760px]:pt-[47px] max-[760px]:pb-[55px]">
        <div className="jr-heading flex items-end justify-between gap-[18px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[19px]">
          <div>
            <div className="label flex items-center text-[0.875rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.115em] uppercase gap-[10px] text-[#d73c26] mb-[14px]">
              The vehicle journey
            </div>
            <h2
              id="jr-title"
              className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[980px]:text-[2.3rem] max-[760px]:text-[clamp(1.65rem,8vw,3.15rem)] max-[760px]:[text-wrap:pretty] font-bold"
            >
              From purchase to sold<span className="text-[var(--orange)]">.</span>
            </h2>
          </div>
          <div className="jr-tools flex items-center gap-[12px] max-[760px]:gap-[10px] max-[420px]:gap-[8px] max-[355px]:gap-[6px] flex-none">
            <button
              ref={playBtnRef}
              type="button"
              className="jr-play flex items-center justify-center min-h-[46px] max-[980px]:min-h-[43px] max-[760px]:min-h-[43px] px-[19px] max-[980px]:px-[12px] max-[760px]:px-[14px] max-[420px]:px-[10px] gap-[9px] text-[0.95rem] max-[980px]:text-[0.88rem] max-[760px]:text-[0.89rem] tracking-[-0.025em] font-bold rounded-[9px] bg-[#122136] hover:bg-[#273c54] text-white min-w-[172px] max-[980px]:min-w-[151px] max-[760px]:min-w-[154px] max-[420px]:min-w-[148px] whitespace-nowrap"
              id="journey-play"
              aria-label={playLabel}
              onClick={togglePlay}
            >
              <Icon name={playing ? "pause" : "play"} className="w-[16px] h-[16px]" />
              {playLabel}
            </button>
            <Link
              href="/journey"
              className="jr-all flex items-center justify-center min-h-[46px] max-[980px]:min-h-[43px] max-[760px]:min-h-[43px] px-[19px] max-[980px]:px-[12px] max-[760px]:px-[14px] max-[420px]:px-[10px] gap-[9px] text-[0.95rem] max-[980px]:text-[0.88rem] max-[760px]:text-[0.89rem] max-[355px]:text-[0.85rem] tracking-[-0.025em] font-bold rounded-[9px] border border-[#cbd3dd] hover:border-[#8091a2] bg-white"
            >
              Full timeline
            </Link>
          </div>
        </div>

        <div
          className="jr-track grid relative grid-cols-8 max-[760px]:grid-cols-4 max-[760px]:gap-[12px_1px] pt-[53px] max-[760px]:pt-[60px] mt-[23px] mb-[26px] max-[760px]:mt-[9px] max-[760px]:mb-[18px] max-[420px]:-mx-[8px] max-[355px]:-mx-[10px]"
          role="tablist"
          aria-label="Vehicle journey stages"
        >
          <div
            className="jr-road absolute left-[6.25%] right-[6.25%] max-[760px]:left-[12.5%] max-[760px]:right-[12.5%] h-[3px] bg-[#d5dfe7] top-[52px] max-[760px]:top-[42px] pointer-events-none"
            aria-hidden="true"
          >
            <i
              className="block h-full bg-[#f65e43] transition-[width] duration-[650ms] ease-[cubic-bezier(.3,.7,.2,1)]"
              style={{ width: travelPct }}
            />
            <RacerCarSvg
              className="jr-racer absolute bottom-0 w-[clamp(73px,7.3vw,105px)] max-[760px]:w-[67px] h-auto -translate-x-1/2 translate-y-[7%] transition-[left] duration-[650ms] ease-[cubic-bezier(.3,.7,.2,1)]"
              style={{ left: travelPct }}
            />
          </div>

          {JOURNEY_STAGES.map((stage, i) => {
            const isSelected = active === i;
            const isPassed = i < active;
            return (
              <button
                key={stage.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`jr-tab-${stage.id}`}
                data-station={i}
                aria-controls={`jr-${stage.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  stop();
                  selectStage(i);
                }}
                onKeyDown={(e) => {
                  const map: Record<string, number> = {
                    ArrowRight: (i + 1) % JOURNEY_STAGES.length,
                    ArrowLeft: (i + endIndex) % JOURNEY_STAGES.length,
                    Home: 0,
                    End: endIndex,
                  };
                  const target = map[e.key];
                  if (target !== undefined) {
                    e.preventDefault();
                    stop();
                    selectStage(target, true);
                  }
                }}
                className={`jr-track-tab flex flex-col items-center gap-[4px] relative min-w-0 pb-[6px] max-[760px]:py-[3px] max-[760px]:rounded-[9px] focus-visible:outline-offset-[-2px] focus-visible:rounded-[8px] ${
                  isPassed ? "passed" : ""
                } ${
                  isSelected
                    ? "text-[#c5371d]"
                    : "text-[#445366] hover:text-[#c5371d]"
                }`}
              >
                <span
                  className={`jr-stop flex items-center w-[40px] h-[38px] max-[760px]:w-[37px] max-[760px]:h-[37px] justify-center text-[1.2rem] max-[760px]:text-[1rem] mt-[5px] max-[760px]:mt-0 max-[760px]:rounded-full ${
                    isSelected
                      ? "text-[var(--action)] max-[760px]:text-white max-[760px]:bg-[#e4462c]"
                      : isPassed
                      ? "max-[760px]:bg-[#e0f3ef] max-[760px]:text-[#06776b]"
                      : "max-[760px]:bg-[#e6ecf3]"
                  }`}
                >
                  <Icon name={stage.icon} />
                </span>
                <b className="tracking-[-0.025em] leading-[1.3] text-[clamp(0.89rem,1.14vw,1.02rem)] max-[980px]:text-[0.83rem] max-[760px]:text-[0.8125rem] max-[420px]:text-[0.755rem] max-[420px]:tracking-[-0.035em] max-[355px]:text-[0.75rem] max-[355px]:tracking-[-0.055em]">
                  {stage.tabLabel}
                </b>
                <small className="text-[0.85rem] max-[980px]:text-[0.78rem] max-[760px]:text-[0.75rem] tracking-[-0.01em] text-[#606c7c]">
                  {stage.date}
                </small>
              </button>
            );
          })}
        </div>

        <div className="jr-display grid grid-cols-[30%_70%] min-[981px]:max-[1200px]:grid-cols-[27%_73%] max-[980px]:grid-cols-[34%_66%] max-[760px]:block rounded-[18px] overflow-hidden bg-white shadow-[0_8px_25px_#0d26460b,0_0_0_1px_#dfe5ed]">
          <div className="jr-visual jr-visual-overlay relative isolate overflow-hidden bg-[#132334] max-[980px]:bg-[#0e1d31] max-[980px]:flex max-[980px]:flex-col max-[980px]:justify-center max-[760px]:flex-row max-[760px]:items-center max-[760px]:p-[13px] max-[760px]:gap-[12px] max-[760px]:bg-[#102237] text-white min-h-full max-[760px]:min-h-0">
            <img
              className="jr-photo absolute max-[980px]:static inset-0 w-full max-[760px]:w-[23%] h-full max-[980px]:h-auto object-cover object-[50%_48%] -z-[2] max-[760px]:rounded-[7px]"
              src="/images/stock-0.webp"
              alt="Graphite BMW M4 Competition in the showroom"
              width={768}
              height={512}
            />
            <div className="jr-identity absolute max-[980px]:static bottom-0 left-0 right-0 p-[6.5%] max-[980px]:p-[20px] max-[760px]:p-0 max-[760px]:leading-[1.35]">
              <span className="block text-[0.875rem] max-[760px]:text-[0.775rem] tracking-[-0.01em] mb-[5px] max-[760px]:mb-[3px] text-[#edf3fc]">
                Sample vehicle · Stock #Z2418
              </span>
              <strong className="text-[clamp(1.09rem,1.44vw,1.4rem)] max-[760px]:text-[0.985rem] max-[420px]:text-[1rem] tracking-[-0.042em] leading-[1.3]">
                {SAMPLE_CARS[0]}
              </strong>
            </div>
          </div>

          <div id="journey-detail" aria-live={playing ? "off" : "polite"} aria-atomic="true">
            {JOURNEY_STAGES.map((stage, i) => (
              <div
                key={stage.id}
                role="tabpanel"
                className="jr-station grid grid-cols-[minmax(0,1.21fr)_minmax(0,1fr)] max-[980px]:grid-cols-1 max-[760px]:block gap-[5%] min-[981px]:max-[1200px]:gap-[4%] max-[980px]:gap-[16px] items-center py-[clamp(25px,2.35vw,36px)] px-[4.6%] min-[981px]:max-[1200px]:py-[23px] min-[981px]:max-[1200px]:px-[3.5%] max-[980px]:p-[25px] max-[760px]:p-[20px] max-[420px]:p-[17px] min-h-[clamp(300px,23vw,342px)] min-[981px]:max-[1200px]:min-h-[328px] max-[760px]:min-h-0 h-full focus-visible:outline-offset-[-2px] focus-visible:rounded-[8px]"
                tabIndex={0}
                id={`jr-${stage.id}`}
                aria-labelledby={`jr-tab-${stage.id}`}
                hidden={active !== i}
              >
                <div className="jr-explainer">
                  <div className="jr-status flex items-center text-[#007165] gap-[7px] font-bold text-[0.875rem] mb-[12px]">
                    <span className="p-[3px] rounded-full text-white bg-[#008c77] w-[18px] h-[18px] inline-flex items-center justify-center">
                      <Icon name="tick" className="w-[12px] h-[12px] stroke-[3]" />
                    </span>
                    {stage.status}
                  </div>
                  <h3 className="text-[clamp(1.42rem,1.9vw,1.9rem)] tracking-[-0.042em] leading-[1.18] [text-wrap:pretty] font-bold">
                    {stage.title}
                  </h3>
                  <p className="mt-[10px] text-[1rem] min-[981px]:max-[1200px]:text-[1rem] leading-[1.55] text-[var(--p)]">
                    {stage.description}
                  </p>
                  <div className="jr-links flex items-center gap-[10px_18px] mt-[17px] max-[760px]:mt-[14px] max-[760px]:mb-[19px] flex-wrap">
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
                </div>

                <dl className="jr-records m-0 bg-[#f3f6fa] rounded-[12px] py-[5px] px-[6%] min-[981px]:max-[1200px]:px-[14px] text-[#3e4f63]">
                  {stage.records.map((rec) => (
                    <div
                      key={rec.label}
                      className="flex items-center justify-between gap-[12px] min-[981px]:max-[1200px]:gap-[7px] tracking-[-0.02em] py-[14px] max-[980px]:py-[8px] max-[760px]:py-[10px] text-[0.93rem] min-[981px]:max-[1200px]:text-[0.885rem] max-[760px]:text-[0.89rem] leading-[1.45] border-t border-[#dce4ec] first:border-t-0"
                    >
                      <dt>{rec.label}</dt>
                      <dd className="m-0 text-right text-[#14263c] font-bold">{rec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
