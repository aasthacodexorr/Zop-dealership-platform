"use client";

import Link from "next/link";
import { useState } from "react";
import { EXAMPLE_RATINGS } from "@/data/home";

export function ReviewsPreviewSection() {
  const [minStars, setMinStars] = useState<number>(0);

  const visibleRatings = EXAMPLE_RATINGS.filter((item) => item.rating >= minStars);

  return (
    <section
      className="container home-reviews w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px] grid grid-cols-[41%_49%] max-[980px]:grid-cols-[41%_53%] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch gap-[10%] max-[980px]:gap-[6%] max-[760px]:gap-[34px] items-center border-b border-[var(--line)]"
      aria-labelledby="reviews-heading"
    >
      <div className="left">
        <div className="label flex items-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:mb-[15px]">
          Google and Facebook reviews
        </div>
        <h2
          id="reviews-heading"
          className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold"
        >
          Stay in touch after delivery.
        </h2>
        <p className="text-[var(--p)] text-[1.1rem] max-[760px]:text-[1.05rem] leading-[1.65] tracking-[-0.015em] mt-[20px] max-[760px]:mt-[15px] max-w-[28rem]">
          Request reviews by text and email. Respond in ZOP and choose what to feature on your website.
        </p>
        <Link
          className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] mt-[24px]"
          href="/reviews"
        >
          Explore Reviews
        </Link>
      </div>

      <div className="widget-demo rounded-[20px] p-[6%] max-[560px]:p-[5%] bg-[#f5f8fc] border border-[#dfe7f1]">
        <div className="widget-head flex items-center justify-between gap-[12px] max-[560px]:gap-[7px] text-[1.25rem] max-[560px]:text-[1.07rem] tracking-[-0.035em]">
          <b>Website widget</b>
          <span className="text-[0.875rem] max-[560px]:text-[0.8rem] tracking-normal text-[var(--sub)]">
            Sample reviews
          </span>
        </div>

        <div
          className="widget-options flex items-center gap-[6px] mt-[17px] mb-[11px]"
          role="group"
          aria-label="Filter the example website widget"
        >
          <button
            type="button"
            aria-pressed={minStars === 0}
            onClick={() => setMinStars(0)}
            className={`border rounded-[8px] py-[8px] px-[14px] max-[560px]:px-[10px] text-[0.9rem] max-[560px]:text-[0.875rem] font-bold transition-colors ${
              minStars === 0
                ? "text-white bg-[#152d45] border-[#152d45]"
                : "border-[#d1d9e4] hover:border-[#334a62]"
            }`}
          >
            All ratings
          </button>
          <button
            type="button"
            aria-pressed={minStars === 4}
            onClick={() => setMinStars(4)}
            className={`border rounded-[8px] py-[8px] px-[14px] max-[560px]:px-[10px] text-[0.9rem] max-[560px]:text-[0.875rem] font-bold transition-colors ${
              minStars === 4
                ? "text-white bg-[#152d45] border-[#152d45]"
                : "border-[#d1d9e4] hover:border-[#334a62]"
            }`}
          >
            4 stars and up
          </button>
        </div>

        <div id="widget-items" aria-live="polite" className="min-h-[130px]">
          {visibleRatings.map((item) => (
            <div
              key={`${item.source}-${item.topic}`}
              className="review-line flex items-center gap-[12px] max-[560px]:gap-[7px] py-[11px] leading-[1.35] text-[0.96rem] max-[560px]:text-[0.89rem] tracking-[-0.02em] border-b border-[#dce3ef] last:border-0"
            >
              <span
                className={`network grid place-items-center flex-none w-[34px] h-[34px] max-[560px]:w-[28px] max-[560px]:h-[28px] rounded-full leading-none font-bold ${
                  item.source === "Google"
                    ? "bg-white border border-[#e1e7ef] text-[#215fc6] text-[1.1rem]"
                    : "bg-[#1965d8] text-white font-[Arial,sans-serif] border-none lowercase text-[1.45rem]"
                }`}
              >
                {item.source[0]}
              </span>
              <span className="flex-1">
                <strong>{item.topic}</strong>
                <small className="block text-[#58687b] text-[0.84rem]">{item.source}</small>
              </span>
              {item.rating ? (
                <span
                  className="rating inline-block whitespace-nowrap text-[#d78402] text-[1.04rem] max-[560px]:text-[0.895rem] tracking-[0.065em] max-[405px]:tracking-normal leading-[1.2]"
                  aria-label={`${item.rating} of 5 stars`}
                >
                  {"★".repeat(item.rating)}
                  <i className="not-italic text-[#d3dae4]">{"★".repeat(5 - item.rating)}</i>
                </span>
              ) : (
                <span className="chip bg-[#e3f7ed] text-[#067455] text-[0.75rem] rounded-[5px] px-[8px] py-[3px] max-[560px]:p-[4px] font-bold whitespace-nowrap inline-flex">
                  {item.status}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="text-[var(--p)] text-[0.93rem] leading-[1.5] mt-[13px]">
          The filter changes what appears on your website. All reviews stay in your inbox.
        </p>
      </div>
    </section>
  );
}
