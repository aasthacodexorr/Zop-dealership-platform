import Link from "next/link";
import { EndCtaSection } from "@/components/sections/end-cta-section";
import { ModuleDemoFrame } from "@/components/sections/module-demo-frame";
import { ModuleTools } from "@/components/sections/module-tools";
import { ModuleWalkthrough } from "@/components/sections/module-walkthrough";
import { AppleIcon, GooglePlayIcon, Icon } from "@/components/ui/icon";
import { SITE_CONFIG } from "@/constants/site";
import { PRODUCTS } from "@/data/products";
import type { ModulePageConfig } from "@/types";

export function ModulePageTemplate({ config }: { config: ModulePageConfig }) {
  const product = PRODUCTS.find((p) => p.id === config.id)!;

  return (
    <main id="main" className={config.pageClass}>
      <section
        className="module-hero dark text-white overflow-hidden [background:radial-gradient(ellipse_58%_106%_at_80%_62%,#1d3a52_0%,#101f31_49%,transparent_86%),#060b12] max-[760px]:[background:radial-gradient(ellipse_100%_60%_at_75%_100%,#1f3b52,#0e1a28_55%,transparent_100%),#060b12]"
        aria-labelledby="title"
      >
        <div className="container module-wrap w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto min-h-[clamp(520px,41vw,670px)] grid grid-cols-[42%_53%] max-[1100px]:grid-cols-[44%_52%] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch gap-[5%] max-[1100px]:gap-[4%] max-[760px]:gap-[36px] items-center py-[clamp(62px,6vw,95px)] max-[760px]:pt-[46px] max-[760px]:pb-[45px]">
          <div className="module-copy">
            <div className="label flex items-center text-[0.875rem] max-[760px]:text-[0.84rem] max-[760px]:tracking-[0.092em] font-bold tracking-[0.1em] uppercase gap-[12px] text-[#edf4fc] mb-[19px] max-[760px]:mb-[15px]">
              <span className="text-[#ff7157] inline-flex">
                <Icon name={config.heroIcon} className="w-[25px] h-[25px]" />
              </span>
              {config.heroLabel}
            </div>
            <h1
              id="title"
              className="text-[clamp(3.35rem,4.85vw,4.95rem)] max-[900px]:text-[5.45vw] max-[760px]:text-[clamp(2.45rem,10.9vw,4.15rem)] leading-[1.044] tracking-[-0.064em] font-bold"
            >
              {config.heroTitleLine1}
              <br />
              <span className="text-[var(--orange)]">{config.heroTitleAccent}</span>
            </h1>
            <p className="text-[clamp(1.05rem,1.32vw,1.25rem)] max-[760px]:text-[1.04rem] leading-[1.55] tracking-[-0.012em] text-[#cbd4e0] max-w-[26em] max-[760px]:max-w-[32rem] mt-[23px] mb-[32px] max-[760px]:mt-[18px] max-[760px]:mb-[24px]">
              {config.heroDescription}
            </p>

            {config.showStoreButtons ? (
              <div className="apps flex items-center flex-wrap gap-[13px] max-[900px]:gap-[8px] max-[760px]:gap-[10px]">
                <a
                  className="store flex items-center bg-[#030608] border border-[#ffffff5c] hover:border-white py-[9px] px-[17px] max-[1150px]:px-[12px] max-[390px]:px-[8px] rounded-[9px] gap-[9px] max-[390px]:gap-[5px] text-[1.18rem] max-[1150px]:text-[1.02rem] max-[390px]:text-[0.91rem] font-semibold tracking-[-0.03em] leading-[1.25]"
                  href={SITE_CONFIG.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AppleIcon className="w-[26px] max-[1150px]:w-[21px] max-[390px]:w-[19px]" />
                  <div>
                    <small className="block text-[0.74rem] font-normal tracking-normal">
                      Download on the
                    </small>
                    App Store
                  </div>
                </a>
                <a
                  className="store flex items-center bg-[#030608] border border-[#ffffff5c] hover:border-white py-[9px] px-[17px] max-[1150px]:px-[12px] max-[390px]:px-[8px] rounded-[9px] gap-[9px] max-[390px]:gap-[5px] text-[1.18rem] max-[1150px]:text-[1.02rem] max-[390px]:text-[0.91rem] font-semibold tracking-[-0.03em] leading-[1.25]"
                  href={SITE_CONFIG.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GooglePlayIcon className="w-[26px] max-[1150px]:w-[21px] max-[390px]:w-[19px]" />
                  <div>
                    <small className="block text-[0.74rem] font-normal tracking-normal">
                      GET IT ON
                    </small>
                    Google Play
                  </div>
                </a>
              </div>
            ) : (
              <div className="flex items-center flex-wrap gap-[13px] max-[900px]:gap-[8px] max-[760px]:gap-[10px]">
                <a
                  className="btn inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[9px] text-[1rem] max-[1100px]:text-[0.95rem] max-[900px]:text-[0.92rem] max-[380px]:text-[0.875rem] leading-none min-h-[55px] max-[900px]:min-h-[49px] px-[27px] max-[1100px]:px-[19px] max-[900px]:px-[13px] max-[760px]:px-[clamp(11px,4vw,21px)] max-[380px]:px-[10px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px]"
                  href={SITE_CONFIG.demoUrl}
                >
                  Book a demo
                </a>
                <a
                  href="#walkthrough"
                  className="btn outline inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#0e151f66] hover:bg-[#ffffff1f] border border-[#ffffff65] hover:border-white hover:-translate-y-[2px] active:translate-y-0 rounded-[9px] text-[1rem] max-[1100px]:text-[0.95rem] max-[900px]:text-[0.92rem] max-[380px]:text-[0.875rem] leading-none min-h-[55px] max-[900px]:min-h-[49px] px-[24px] max-[1100px]:px-[19px] max-[900px]:px-[13px] max-[760px]:px-[clamp(11px,4vw,21px)] max-[380px]:px-[10px] backdrop-blur-[10px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px]"
                >
                  See how it works
                </a>
              </div>
            )}
          </div>

          <ModuleDemoFrame title={config.demoTitle} scenes={config.demoScenes} />
        </div>
      </section>

      <ModuleWalkthrough
        moduleId={config.id}
        label={config.walkthroughLabel}
        heading={config.walkthroughHeading}
        steps={config.walkthroughSteps}
      />

      {config.flow && (
        <section
          className="flow bg-[#0f2238] text-white"
          aria-labelledby={config.flow.ariaLabelledBy}
        >
          <div className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto grid grid-cols-[1.3fr_1fr] max-[900px]:grid-cols-1 gap-[12%] max-[900px]:gap-[25px] items-center py-[70px] max-[760px]:py-[50px]">
            <div>
              <div className="label flex items-center text-[0.875rem] max-[760px]:text-[0.84rem] max-[760px]:tracking-[0.092em] font-bold tracking-[0.1em] uppercase gap-[10px] text-[#ff876e] mb-[19px] max-[760px]:mb-[15px]">
                {config.flow.label}
              </div>
              <h2
                id={config.flow.ariaLabelledBy}
                className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold"
              >
                {config.flow.title}
              </h2>
              <p className="mt-[18px] text-[#d3deeb] max-w-[35em] text-[1.1rem] max-[760px]:text-[1rem] leading-[1.65] tracking-[-0.015em]">
                {config.flow.description}
              </p>
              {config.flow.moreLink && (
                <Link
                  className="mobile-more inline-block text-white text-[1rem] font-bold mt-[22px] underline underline-offset-[5px] decoration-[#ff735d] hover:text-[#ffa18f]"
                  href={config.flow.moreLink.href}
                >
                  {config.flow.moreLink.label}
                </Link>
              )}
            </div>

            <ul
              className={`p-0 list-none grid gap-[18px_24px] items-center max-[760px]:m-0 ${
                config.flow.isReviewSummary
                  ? "review-summary grid-cols-1"
                  : "grid-cols-2 max-[900px]:grid-cols-3 max-[760px]:grid-cols-2"
              }`}
            >
              {config.flow.items.map((item) => (
                <li
                  key={item.text}
                  className={`flex items-center gap-[10px] font-bold tracking-[-0.03em] ${
                    config.flow?.isReviewSummary
                      ? "text-[1.035rem] max-[760px]:text-[1rem] leading-[1.5]"
                      : "text-[1.15rem] max-[760px]:text-[1rem]"
                  }`}
                >
                  <span data-i={item.icon} className="text-[#4ad2c7] inline-flex">
                    <Icon name={item.icon} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ModuleTools
        heading={config.toolsHeading}
        groups={product.groups}
        tourIndex={config.tourIndex}
        nextModule={config.nextModule}
      />

      <EndCtaSection
        label={config.endLabel}
        heading={config.endHeading}
        description={config.endDescription}
      />
    </main>
  );
}
