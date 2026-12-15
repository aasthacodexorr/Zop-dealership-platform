"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { ProductId, WalkthroughStep } from "@/types";

interface ModuleWalkthroughProps {
  moduleId: ProductId;
  label: string;
  heading: string;
  steps: WalkthroughStep[];
}

export function ModuleWalkthrough({
  moduleId,
  label,
  heading,
  steps,
}: ModuleWalkthroughProps) {
  const [active, setActive] = useState(0);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scenarioGradient =
    moduleId === "marketing" || moduleId === "websites"
      ? "bg-[linear-gradient(145deg,#dbf0ef,#e5f4f2_49%,#dcecf1)]"
      : moduleId === "crm" || moduleId === "operations"
      ? "bg-[linear-gradient(145deg,#f1ecfb,#e9edfa_49%,#e1ecf4)]"
      : "bg-[linear-gradient(145deg,#e2eaf6,#edf3f9_54%,#dcecf1)]";

  return (
    <section
      className="container walkthrough w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px] grid grid-cols-[43%_49%] max-[1100px]:grid-cols-[45%_50%] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch gap-[8%] max-[1100px]:gap-[5%] max-[760px]:gap-[36px] items-center"
      id="walkthrough"
      aria-labelledby="how"
    >
      <div className="walk-copy">
        <div className="label flex items-center text-[0.875rem] max-[760px]:text-[0.84rem] max-[760px]:tracking-[0.092em] font-bold tracking-[0.1em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:mb-[15px]">
          {label}
        </div>
        <h2
          id="how"
          className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold"
        >
          {heading}
        </h2>
        <div className="walk-steps mt-[32px] max-[760px]:mt-[23px]">
          {steps.map((step, i) => {
            const expanded = active === i;
            return (
              <div
                key={step.title}
                className="walk-row border-t border-[var(--line)] last:border-b"
              >
                <h3 className="text-[clamp(1.12rem,1.4vw,1.35rem)] leading-[1.3] font-bold">
                  <button
                    ref={(el) => {
                      btnRefs.current[i] = el;
                    }}
                    type="button"
                    id={`action${i}`}
                    aria-controls={`detail${i}`}
                    aria-expanded={expanded}
                    aria-disabled={expanded}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => {
                      const n = steps.length;
                      const map: Record<string, number> = {
                        ArrowUp: (i + n - 1) % n,
                        ArrowDown: (i + 1) % n,
                        Home: 0,
                        End: n - 1,
                      };
                      const target = map[e.key];
                      if (target !== undefined) {
                        e.preventDefault();
                        btnRefs.current[target]?.focus();
                        setActive(target);
                      }
                    }}
                    className={`flex items-center justify-between text-left gap-[14px] py-[20px] w-full tracking-[-0.035em] ${
                      expanded
                        ? "text-[#c03a22] cursor-default"
                        : "hover:text-[#c03a22]"
                    }`}
                  >
                    {step.title}
                    <span
                      className={`inline-flex transition-transform duration-200 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    >
                      <Icon name="down" />
                    </span>
                  </button>
                </h3>
                <p
                  id={`detail${i}`}
                  hidden={!expanded}
                  className="text-[1.045rem] max-[760px]:text-[1rem] mt-[-7px] mb-[24px] leading-[1.6] text-[var(--p)]"
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className={`scenario grid place-items-center ${scenarioGradient} py-[10%] px-[9%] max-[1100px]:py-[7%] max-[1100px]:px-[5%] max-[760px]:py-[7%] max-[760px]:px-[5%] rounded-[22px] max-[760px]:rounded-[15px]`}
      >
        <div className="snapshot-box bg-white min-w-0 w-full max-w-[480px] rounded-[16px] shadow-[0_15px_36px_#23416b17] border border-[#dbe4ee] overflow-hidden tracking-[-0.02em]">
          <div className="scenario-head flex items-center gap-[15px] max-[1100px]:gap-[10px] max-[900px]:flex-wrap max-[760px]:gap-[8px] p-[6%] max-[760px]:p-[5%] border-b border-[#e6ebf1]">
            <img
              src="/images/stock-0.webp"
              alt="Grey BMW M4"
              className="w-[25%] max-[760px]:w-[21%] max-[380px]:hidden aspect-[1.46] object-cover rounded-[8px]"
            />
            <div>
              <b className="block text-[1.04rem] max-[760px]:text-[0.97rem] tracking-[-0.035em]">
                2024 BMW M4
              </b>
              <span className="text-[#596477] text-[0.885rem] max-[760px]:text-[0.8125rem]">
                Competition · #Z2418
              </span>
            </div>
            <span className="ml-auto bg-[#eef3f7] rounded-[6px] tracking-normal py-[4px] px-[8px] max-[900px]:py-[3px] max-[900px]:px-[5px] text-[0.805rem] max-[760px]:text-[0.75rem] text-[#596477]">
              Example
            </span>
          </div>

          <div aria-live="polite" aria-atomic="true">
            {steps.map((step, i) => (
              <div
                key={step.snapshotTitle}
                className="snapshot pt-[6%] px-[6%] pb-[4%] max-[760px]:pt-[6%] max-[760px]:px-[5%] max-[760px]:pb-[4%]"
                hidden={active !== i}
              >
                <h3 className="text-[1.33rem] max-[760px]:text-[1.2rem] tracking-[-0.045em] font-bold">
                  {step.snapshotTitle}
                </h3>
                <dl className="mt-[16px] max-[760px]:mt-[12px] mb-0">
                  {step.records.map((rec, idx) => (
                    <div
                      key={rec.label}
                      className={`flex items-center justify-between gap-[10px] py-[12px] max-[760px]:text-[0.925rem] max-[380px]:text-[0.88rem] ${
                        idx > 0 ? "border-t border-[#ebedf0]" : ""
                      }`}
                    >
                      <dt className="text-[#515f70]">{rec.label}</dt>
                      <dd
                        className={`text-right m-0 font-bold ${
                          idx === step.records.length - 1 ? "text-[#007467]" : ""
                        }`}
                      >
                        {rec.value}
                      </dd>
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
