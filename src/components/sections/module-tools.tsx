"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { useModals } from "@/components/common/modal-context";
import type { IconName, ProductGroup } from "@/types";

interface ModuleToolsProps {
  heading: string;
  groups: ProductGroup[];
  tourIndex: number;
  nextModule: {
    href: string;
    icon: IconName;
    label: string;
  };
}

export function ModuleTools({
  heading,
  groups,
  tourIndex,
  nextModule,
}: ModuleToolsProps) {
  const { openCatalog, openTour } = useModals();
  const [selectedGroup, setSelectedGroup] = useState<"all" | number>("all");

  return (
    <section className="light bg-[#f4f6f9]" aria-labelledby="tools">
      <div className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px]">
        <div className="tools-head flex justify-between items-center gap-[18px] flex-wrap">
          <h2
            id="tools"
            className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold"
          >
            {heading}
          </h2>
          <button
            type="button"
            className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px]"
            onClick={() => openCatalog("")}
          >
            <Icon name="search" />
            Search all features
          </button>
        </div>

        <div
          className="tool-filter flex items-center mt-[32px] max-[760px]:mt-[22px] gap-[9px] max-[760px]:gap-[6px] flex-wrap"
          role="group"
          aria-label="Filter features in this module"
        >
          <button
            type="button"
            aria-pressed={selectedGroup === "all"}
            onClick={() => setSelectedGroup("all")}
            className={`py-[10px] px-[16px] max-[760px]:py-[9px] max-[760px]:px-[11px] text-[0.93rem] max-[760px]:text-[0.875rem] tracking-[-0.02em] font-bold border rounded-[8px] ${
              selectedGroup === "all"
                ? "bg-[#11243b] text-white border-[#11243b]"
                : "bg-white text-[#3e526a] border-[#d4deeb] hover:border-[#4a5f7b]"
            }`}
          >
            All tools
          </button>
          {groups.map((group, idx) => {
            const pressed = selectedGroup === idx;
            return (
              <button
                key={group.name}
                type="button"
                aria-pressed={pressed}
                onClick={() => setSelectedGroup(idx)}
                className={`py-[10px] px-[16px] max-[760px]:py-[9px] max-[760px]:px-[11px] text-[0.93rem] max-[760px]:text-[0.875rem] tracking-[-0.02em] font-bold border rounded-[8px] ${
                  pressed
                    ? "bg-[#11243b] text-white border-[#11243b]"
                    : "bg-white text-[#3e526a] border-[#d4deeb] hover:border-[#4a5f7b]"
                }`}
              >
                {group.name}
              </button>
            );
          })}
        </div>

        <div
          className="toolset grid grid-cols-3 max-[900px]:grid-cols-2 max-[540px]:block gap-x-[5%] mt-[26px]"
          aria-live="polite"
        >
          {groups.map((group, groupIdx) =>
            group.features.map((feature) => {
              const hidden = selectedGroup !== "all" && selectedGroup !== groupIdx;
              return (
                <article
                  key={`${group.name}-${feature.name}`}
                  hidden={hidden}
                  className="pt-[29px] pb-[35px] border-t border-[#d4dce5] max-[540px]:relative max-[540px]:pt-[23px] max-[540px]:pr-0 max-[540px]:pb-[25px] max-[540px]:pl-[38px]"
                >
                  <span
                    data-i={feature.icon}
                    className="text-[#c83f24] inline-flex max-[540px]:absolute max-[540px]:left-0 max-[540px]:top-[23px]"
                  >
                    <Icon name={feature.icon} className="w-[26px] h-[26px] max-[540px]:w-[23px] max-[540px]:h-[23px]" />
                  </span>
                  <h3 className="text-[1.27rem] max-[540px]:text-[1.19rem] leading-[1.3] tracking-[-0.035em] mt-[14px] max-[540px]:mt-0 mb-[8px] [text-wrap:pretty] font-bold">
                    {feature.name}
                  </h3>
                  <p className="text-[1rem] leading-[1.6] text-[var(--p)] tracking-[-0.015em]">
                    {feature.description}
                  </p>
                </article>
              );
            })
          )}
        </div>

        <div className="continue flex justify-between items-center gap-[18px] flex-wrap border-t border-[#d4dce5] pt-[28px] max-[540px]:items-start max-[540px]:flex-col max-[540px]:gap-[22px]">
          <button
            type="button"
            className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px]"
            onClick={() => openTour(tourIndex)}
          >
            <Icon name="play" />
            Take the product tour
          </button>
          <Link
            className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px]"
            href={nextModule.href}
          >
            <Icon name={nextModule.icon} />
            {nextModule.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
