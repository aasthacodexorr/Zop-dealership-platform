"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SamplePreview } from "@/components/common/sample-preview";
import { useModals } from "@/components/common/modal-context";
import { PRODUCTS } from "@/data/products";

export function PlatformSection() {
  const { openTour, openCatalog } = useModals();
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = useCallback((index: number, focus = false, updateHash = true) => {
    setActive(index);
    if (focus) {
      tabRefs.current[index]?.focus({ preventScroll: true });
    }
    if (updateHash && typeof window !== "undefined") {
      history.replaceState(null, "", `#${PRODUCTS[index].id}`);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const pos = PRODUCTS.findIndex((p) => p.id === hash);
      if (pos >= 0) {
        setActive(pos);
        sectionRef.current?.scrollIntoView();
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const product = PRODUCTS[active];

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px]"
    >
      <div className="center text-center">
        <div className="label flex items-center justify-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:mb-[15px]">
          The ZOP platform
        </div>
        <h2 className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold">
          Explore what ZOP can do.
        </h2>
      </div>

      <div
        className="tabs flex items-center justify-between mt-[50px] border-b border-[var(--line)] gap-[12px] min-[981px]:gap-[8px] max-[980px]:grid max-[980px]:grid-cols-4 max-[980px]:gap-[8px] max-[980px]:border-none max-[980px]:mt-[35px] max-[760px]:gap-[6px] max-[560px]:grid-cols-2 max-[560px]:gap-[7px]"
        id="tabs"
        role="tablist"
        aria-label="Product areas"
      >
        {PRODUCTS.map((p, i) => {
          const selected = active === i;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${p.id}`}
              aria-controls="panel"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(i, false, true)}
              onKeyDown={(e) => {
                const n = PRODUCTS.length;
                const map: Record<string, number> = {
                  ArrowLeft: (i + n - 1) % n,
                  ArrowRight: (i + 1) % n,
                  Home: 0,
                  End: n - 1,
                };
                const target = map[e.key];
                if (target !== undefined) {
                  e.preventDefault();
                  selectTab(target, true, true);
                }
              }}
              className={`inline-flex items-center justify-center gap-[9px] min-[981px]:gap-[7px] min-[981px]:px-[2px] min-[981px]:text-[clamp(0.875rem,1.16vw,1rem)] min-[981px]:max-[1140px]:flex-col max-[1180px]:text-[0.93rem] max-[1180px]:gap-[7px] max-[980px]:border max-[980px]:rounded-[9px] max-[980px]:py-[11px] max-[980px]:px-[6px] max-[980px]:text-[0.93rem] max-[760px]:text-[0.875rem] max-[760px]:flex-col max-[760px]:py-[12px] max-[760px]:px-[2px] max-[760px]:gap-[6px] max-[560px]:flex-row max-[560px]:justify-start max-[560px]:py-[13px] max-[560px]:px-[12px] max-[560px]:gap-[9px] max-[560px]:text-[0.9125rem] max-[405px]:px-[9px] max-[405px]:text-[0.875rem] max-[380px]:text-[0.8rem] tracking-[-0.023em] font-bold pb-[20px] relative whitespace-nowrap min-h-[44px] ${
                selected
                  ? "text-[var(--ink)] max-[980px]:border-[#ff806a] max-[980px]:bg-[#fff4f0]"
                  : "text-[var(--sub)] hover:text-[var(--ink)] max-[980px]:border-[#e3e7ed]"
              }`}
            >
              <span className={selected ? "text-[var(--action)] inline-flex" : "inline-flex"}>
                <Icon name={p.icon} className="max-[760px]:w-[23px] max-[760px]:h-[23px] max-[560px]:w-[19px] max-[560px]:h-[19px]" />
              </span>
              {p.name}
              {selected && (
                <span
                  aria-hidden="true"
                  className="block h-[3px] bg-[var(--orange)] absolute left-0 right-0 -bottom-[1px] rounded-[4px] max-[980px]:hidden"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        className="showcase grid grid-cols-[0.82fr_1.18fr] max-[980px]:grid-cols-[1fr_1.14fr] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch items-center gap-[6%] max-[1180px]:gap-[4%] max-[980px]:gap-[3%] max-[760px]:gap-[32px] pt-[46px] max-[760px]:pt-[34px] min-h-[465px] max-[980px]:min-h-0 focus:outline-none"
        id="panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`tab-${product.id}`}
      >
        <div>
          <h3 className="text-[clamp(1.9rem,2.8vw,2.8rem)] font-bold mb-[24px] max-[760px]:mb-[19px]">
            {product.title}
          </h3>
          <ul className="m-0 p-0 list-none flex flex-col gap-[15px]">
            {product.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-[11px] text-[#405064] text-[1rem] max-[980px]:text-[0.982rem] tracking-[-0.016em]"
              >
                <span className="mt-[2px] w-[19px] h-[19px] text-[#008981] bg-[#def6f2] rounded-full p-[3px] inline-flex items-center justify-center flex-none">
                  <Icon name="tick" className="w-[13px] h-[13px] stroke-[3]" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <Link
            className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] mt-[26px]"
            href={`/${product.id}`}
          >
            Explore {product.name}
          </Link>
        </div>

        <SamplePreview index={active} />
      </div>

      <div className="catalog-bar flex items-center justify-center gap-[9px] mt-[42px] max-[760px]:mt-[29px] text-[var(--p)] text-[1rem] max-[760px]:text-[0.96rem] flex-wrap">
        <button
          type="button"
          className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] max-[420px]:text-[0.89rem] max-[420px]:gap-[6px]"
          onClick={() => openTour(0)}
        >
          <Icon name="play" />
          Take a tour
        </button>
        <span
          className="tour-divider h-[18px] w-[1px] bg-[#d4dae3] mx-[14px] max-[420px]:mx-[4px] max-[355px]:hidden"
          aria-hidden="true"
        />
        <button
          type="button"
          className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] max-[420px]:text-[0.89rem] max-[420px]:gap-[6px]"
          onClick={() => openCatalog("")}
        >
          <Icon name="search" />
          Browse all features
        </button>
      </div>
    </section>
  );
}
