"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { SamplePreview } from "@/components/common/sample-preview";
import { useModals } from "@/components/common/modal-context";
import { SITE_CONFIG } from "@/constants/site";
import { PRODUCTS, TOUR_STORY } from "@/data/products";

export function TourDialog() {
  const { tourOpen, tourStep, setTourStep, closeTour } = useModals();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (tourOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      headingRef.current?.focus({ preventScroll: true });
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [tourOpen, tourStep]);

  const current = TOUR_STORY[tourStep] ?? TOUR_STORY[0];
  const product = PRODUCTS[current.productIndex];
  const isLast = tourStep === TOUR_STORY.length - 1;

  return (
    <dialog
      ref={dialogRef}
      id="tour"
      aria-label="Interactive product tour"
      className="w-[min(94vw,1000px)]"
      onClose={closeTour}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog || e.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        ) {
          closeTour();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" && tourStep < TOUR_STORY.length - 1) {
          setTourStep(tourStep + 1);
        } else if (e.key === "ArrowLeft" && tourStep > 0) {
          setTourStep(tourStep - 1);
        }
      }}
    >
      <div className="dialog-top flex items-center justify-between py-[19px] px-[27px] max-[760px]:py-[12px] max-[760px]:px-[17px] border-b border-[var(--line)] font-bold text-[0.95rem]">
        <span>Product tour &nbsp; / &nbsp; Sample deal</span>
        <button
          type="button"
          className="x grid place-items-center bg-[#edf2f7] hover:bg-[#dce5ef] w-[36px] h-[36px] rounded-full"
          aria-label="Close tour"
          onClick={closeTour}
        >
          <Icon name="x" />
        </button>
      </div>

      <div className="story grid grid-cols-[54%_1fr] max-[980px]:grid-cols-[50%_1fr] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch items-center gap-[4%] max-[760px]:gap-[20px] p-[30px] max-[980px]:p-[20px] max-[760px]:px-[20px] max-[760px]:pt-[16px] max-[760px]:pb-0">
        <SamplePreview index={current.productIndex} inTour />
        <div className="story-copy">
          <div className="label flex items-center text-[0.78rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:text-[0.715rem] max-[760px]:mb-[7px]">
            {product.name}
          </div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-[2.4rem] max-[980px]:text-[2rem] max-[760px]:text-[1.55rem] outline-none font-bold"
          >
            {current.title}
          </h2>
          <p className="mt-[16px] text-[1.02rem] max-[760px]:text-[1rem] max-[760px]:leading-[1.48] max-[760px]:mt-[9px] max-[760px]:mb-[19px] text-[var(--p)] leading-[1.65] tracking-[-0.015em]">
            {current.description}
          </p>
        </div>
      </div>

      <div className="controls flex items-center justify-between py-[18px] px-[30px] max-[760px]:py-[12px] max-[760px]:px-[17px] max-[760px]:sticky max-[760px]:bottom-0 max-[760px]:bg-white border-t border-[var(--line)] gap-[12px] max-[760px]:gap-[4px] max-[405px]:px-[12px] max-[405px]:gap-[3px]">
        <button
          type="button"
          className="back p-[8px] font-semibold disabled:text-[#858e9b] disabled:cursor-default"
          disabled={tourStep === 0}
          onClick={() => setTourStep(tourStep - 1)}
        >
          Back
        </button>

        <div className="progress flex items-center">
          {TOUR_STORY.map((s, k) => (
            <button
              key={s.title}
              type="button"
              className="tour-progress-btn h-[28px] p-[3px] max-[760px]:p-[2px] max-[405px]:p-[2px]"
              aria-label={s.title}
              aria-current={tourStep === k ? "true" : "false"}
              onClick={() => setTourStep(k)}
            />
          ))}
        </div>

        {isLast ? (
          <a
            className="inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[8px] text-[0.929rem] max-[405px]:text-[0.815rem] leading-none min-h-[44px] px-[21px] max-[405px]:px-[10px] whitespace-nowrap transition-[background,transform,border] duration-200"
            href={SITE_CONFIG.demoUrl}
          >
            Book a demo
          </a>
        ) : (
          <button
            type="button"
            className="inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[8px] text-[0.929rem] max-[405px]:text-[0.815rem] leading-none min-h-[44px] px-[21px] max-[405px]:px-[10px] whitespace-nowrap transition-[background,transform,border] duration-200"
            onClick={() => setTourStep(tourStep + 1)}
          >
            Next
          </button>
        )}
      </div>
    </dialog>
  );
}
