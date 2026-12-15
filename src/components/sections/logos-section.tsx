import { MetaLogoIcon } from "@/components/ui/icon";

export function LogosSection() {
  return (
    <section
      className="logos bg-[#f6f7f9] border-b border-[#e7e9ee]"
      aria-label="Selected integrations"
    >
      <div className="container logo-row w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto flex items-center justify-between min-h-[clamp(98px,7.8vw,128px)] gap-[4.3%] max-[980px]:flex-col max-[980px]:gap-[20px] max-[980px]:py-[22px] max-[980px]:pb-[26px] max-[760px]:py-[25px] max-[760px]:pb-[30px]">
        <span className="logo-caption flex items-center font-bold uppercase text-[#687280] m-0 text-[0.72rem] max-[760px]:text-[0.66rem] tracking-[0.105em] whitespace-nowrap">
          Integrates with
        </span>
        <div className="partners flex-1 flex items-center justify-between text-[#555e6c] text-[clamp(1.1rem,1.82vw,1.9rem)] max-[980px]:w-full max-[980px]:text-[2.15vw] max-[760px]:grid max-[760px]:grid-cols-3 max-[760px]:gap-[22px_10px] max-[760px]:text-center max-[760px]:justify-items-center max-[760px]:text-[clamp(0.96rem,4.25vw,1.35rem)] leading-[1.1] gap-[3%]">
          <span className="dealertrack flex items-center font-bold tracking-[-0.078em] text-[0.94em]">
            Dealertrack
          </span>
          <span
            aria-label="CARFAX"
            className="carfax flex items-center font-bold gap-[2px] max-[760px]:gap-[1px] tracking-normal"
          >
            {["C", "A", "R", "F", "A", "X"].map((ch) => (
              <b
                key={ch}
                className="bg-[#555e6c] text-[#f6f7f9] grid place-items-center w-[1.05em] h-[1.4em] text-[0.65em]"
              >
                {ch}
              </b>
            ))}
          </span>
          <span className="autotrader flex items-center font-bold tracking-[-0.062em] italic text-[0.94em] [-webkit-text-stroke:0.6px]">
            AutoTrader
          </span>
          <span className="cargurus flex items-center font-bold font-['Trebuchet_MS',Inter,sans-serif] tracking-[-0.075em]">
            CarGurus
          </span>
          <span className="meta flex items-center font-medium gap-[4px] tracking-[-0.049em] text-[1.1em] [-webkit-text-stroke:0.65px]">
            <MetaLogoIcon className="w-[1.36em]" />
            Meta
          </span>
          <span className="google flex items-center text-[1.1em] font-medium tracking-[-0.068em] [-webkit-text-stroke:1px]">
            Google
          </span>
        </div>
      </div>
    </section>
  );
}
