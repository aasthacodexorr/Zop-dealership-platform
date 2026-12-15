import { SITE_CONFIG } from "@/constants/site";

interface EndCtaSectionProps {
  label?: string;
  heading: string;
  description: string;
}

export function EndCtaSection({
  label = "Book a demo",
  heading,
  description,
}: EndCtaSectionProps) {
  return (
    <section className="end dark bg-[#080f19] text-white py-[83px] max-[760px]:py-[60px]">
      <div className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto flex items-center justify-between gap-[40px] max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-[25px]">
        <div>
          <div className="label flex items-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#ff755b] mb-[19px] max-[760px]:mb-[15px]">
            {label}
          </div>
          <h2 className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold">
            {heading}
          </h2>
          <p className="text-[#bcc6d3] text-[1.1rem] max-[760px]:text-[1.05rem] leading-[1.65] tracking-[-0.015em] mt-[15px] max-w-none">
            {description}
          </p>
        </div>
        <a
          className="btn inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[9px] text-[1rem] max-[760px]:text-[0.95rem] leading-none min-h-[55px] max-[760px]:min-h-[50px] px-[27px] max-[760px]:px-[19px] max-[380px]:px-[15px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px]"
          href={SITE_CONFIG.demoUrl}
        >
          Book a demo
        </a>
      </div>
    </section>
  );
}
