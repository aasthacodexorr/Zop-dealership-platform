import Link from "next/link";
import { AppleIcon, GooglePlayIcon, Icon } from "@/components/ui/icon";
import { SAMPLE_CARS, SAMPLE_MILEAGE, SITE_CONFIG } from "@/constants/site";

export function MobileAppSection() {
  return (
    <section
      id="mobile"
      className="dark text-white overflow-hidden bg-[radial-gradient(ellipse_at_76%_110%,#254459,#111d2c_39%,#080f19_71%)]"
    >
      <div className="container mobile-grid w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto grid grid-cols-[0.9fr_1.1fr] max-[1180px]:grid-cols-2 max-[1180px]:gap-[1%] max-[980px]:gap-[10px] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch items-center gap-[6%] max-[760px]:gap-[32px]">
        <div className="mobile-copy py-[110px] max-[980px]:py-[75px] max-[760px]:pt-[62px] max-[760px]:pb-0">
          <div className="label flex items-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#ff755b] mb-[19px] max-[760px]:mb-[15px]">
            ZOP Dealer mobile app
          </div>
          <h2 className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold">
            Step away from <br className="max-[760px]:hidden" />
            the desk.
          </h2>
          <p className="text-[#bcc6d3] text-[1.1rem] max-[760px]:text-[1.05rem] leading-[1.65] tracking-[-0.015em] mt-[20px] max-[760px]:mt-[15px] max-w-[440px]">
            Run a custom inspection, capture test drive photos and verify delivery. Get the full web app on your phone, plus VIN scanning, ID scanning and location capture.
          </p>
          <Link
            className="mobile-more inline-block text-white text-[1rem] font-bold mt-[22px] underline underline-offset-[5px] decoration-[#ff735d] hover:text-[#ffa18f]"
            href="/mobile-app"
          >
            Explore the mobile app
          </Link>

          <div className="apps flex items-center flex-wrap gap-[15px] max-[980px]:gap-[8px] mt-[25px]">
            <a
              className="store flex items-center bg-[#030608] border border-[#ffffff5c] hover:border-white py-[9px] px-[17px] max-[980px]:px-[10px] max-[510px]:py-[8px] max-[510px]:px-[11px] max-[380px]:px-[9px] rounded-[9px] gap-[9px] max-[510px]:gap-[6px] text-[1.18rem] max-[980px]:text-[1rem] max-[510px]:tracking-[-0.04em] font-semibold tracking-[-0.03em] leading-[1.25]"
              href={SITE_CONFIG.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppleIcon className="w-[26px] max-[980px]:w-[22px] max-[380px]:w-[18px]" />
              <div>
                <small className="block text-[0.74rem] font-normal tracking-normal">
                  Download on the
                </small>
                App Store
              </div>
            </a>
            <a
              className="store flex items-center bg-[#030608] border border-[#ffffff5c] hover:border-white py-[9px] px-[17px] max-[980px]:px-[10px] max-[510px]:py-[8px] max-[510px]:px-[11px] max-[380px]:px-[9px] rounded-[9px] gap-[9px] max-[510px]:gap-[6px] text-[1.18rem] max-[980px]:text-[1rem] max-[510px]:tracking-[-0.04em] font-semibold tracking-[-0.03em] leading-[1.25]"
              href={SITE_CONFIG.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GooglePlayIcon className="w-[26px] max-[980px]:w-[22px] max-[380px]:w-[18px]" />
              <div>
                <small className="block text-[0.74rem] font-normal tracking-normal">
                  GET IT ON
                </small>
                Google Play
              </div>
            </a>
          </div>
        </div>

        <div
          className="phones relative h-full min-h-[500px] max-[760px]:h-[min(108vw,495px)] max-[760px]:min-h-0 max-[760px]:w-full max-[760px]:max-w-[475px] max-[760px]:self-center self-end isolate"
          aria-label="Illustrative ZOP mobile inventory and vehicle screens"
          role="img"
        >
          {/* Left Phone: Inventory */}
          <div
            id="phone-list"
            className="device absolute top-[13%] left-[6%] max-[980px]:w-[58%] max-[980px]:left-0 max-[980px]:top-[18%] max-[760px]:left-[4%] max-[760px]:top-[6%] max-[760px]:w-[58%] max-[760px]:max-w-[259px] w-[47%] max-w-[285px] aspect-[0.49] bg-white border-[6px] border-[#0a0d12] shadow-[0_0_0_2px_#566577,0_0_0_4px_#15191f,14px_14px_45px_#0008] text-[var(--ink)] rounded-[14%/7%] overflow-hidden -rotate-[7deg]"
          >
            <div className="phone-bar flex items-center justify-between h-[8%] px-[8%] text-[0.76rem] relative">
              <span>9:41</span>
              <i className="absolute left-[35%] top-[25%] w-[30%] h-[55%] rounded-[30px] bg-[#050505]" />
              <b className="tracking-[-1px]">▮▮▮</b>
            </div>
            <div className="phone-title flex items-center justify-between pt-[4%] px-[6%] pb-[6%] text-[1.1rem] max-[760px]:text-[1rem] max-[380px]:text-[0.86rem] tracking-[-0.04em] font-bold">
              Inventory
              <span className="text-[#1b62d3] inline-flex">
                <Icon name="scan" />
              </span>
            </div>
            {SAMPLE_CARS.map((car, i) => (
              <div
                key={car}
                className="stock-row flex items-center gap-[7px] py-[6%] px-[4%] text-[0.8rem] max-[510px]:text-[0.76rem] tracking-[-0.022em] border-b border-[#e9eef3] last:border-0"
              >
                <img
                  loading="lazy"
                  alt=""
                  src={`/images/stock-${i}.webp`}
                  className="w-[29%] rounded-[5px] object-cover aspect-[1.6]"
                />
                <div className="flex-1 min-w-0">
                  <strong className="block truncate">{car}</strong>
                  <small className="block text-[#566478] text-[0.755rem] tracking-[-0.015em] font-normal">
                    #Z{2418 + i} &nbsp; · &nbsp; {SAMPLE_MILEAGE[i]}
                  </small>
                </div>
              </div>
            ))}
            <div className="phone-foot flex items-center justify-between text-[#365271] pt-[10%] px-[10%] pb-0">
              <span className="text-[#0763ff] inline-flex">
                <Icon name="car" />
              </span>
              <Icon name="people" />
              <Icon name="deals" />
              <Icon name="chart" />
            </div>
          </div>

          {/* Right Phone: Vehicle details */}
          <div
            id="phone-car"
            className="device absolute top-[23%] left-[46%] max-[980px]:w-[58%] max-[980px]:left-[43%] max-[980px]:top-[28%] max-[760px]:left-[40%] max-[760px]:top-[17%] max-[760px]:w-[58%] max-[760px]:max-w-[259px] w-[47%] max-w-[285px] aspect-[0.49] bg-white border-[6px] border-[#0a0d12] shadow-[0_0_0_2px_#566577,0_0_0_4px_#15191f,14px_14px_45px_#0008] text-[var(--ink)] rounded-[14%/7%] overflow-hidden rotate-[7deg]"
          >
            <div className="phone-bar flex items-center justify-between h-[8%] px-[8%] text-[0.76rem] relative">
              <span>9:41</span>
              <i className="absolute left-[35%] top-[25%] w-[30%] h-[55%] rounded-[30px] bg-[#050505]" />
              <b className="tracking-[-1px]">▮▮▮</b>
            </div>
            <div className="phone-title flex items-center justify-between pt-[4%] px-[6%] pb-[6%] text-[1.1rem] max-[760px]:text-[1rem] max-[380px]:text-[0.86rem] tracking-[-0.04em] font-bold">
              Vehicle details
              <span className="text-[#1b62d3] inline-flex">
                <Icon name="scan" />
              </span>
            </div>
            <img loading="lazy" alt="" src="/images/stock-0.webp" className="w-full" />
            <div className="phone-info p-[6%]">
              <span className="chip bg-[#e3f7ed] text-[#067455] text-[0.75rem] rounded-[5px] px-[8px] py-[3px] font-bold whitespace-nowrap inline-flex">
                In stock
              </span>
              <strong className="block text-[1.25rem] max-[760px]:text-[1.1rem] tracking-[-0.05em] mt-[6px]">
                2024 BMW M4
              </strong>
              <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
                Competition &nbsp; · &nbsp; 18,420 km
              </small>
              <div className="flex items-center gap-[8px] text-[0.85rem] max-[510px]:text-[0.78rem] py-[5%] border-t border-[var(--line)] mt-[6%]">
                <Icon name="file" />
                CARFAX report
                <span className="ml-auto text-[#008675] inline-flex max-[510px]:hidden">
                  <Icon name="tick" />
                </span>
              </div>
              <div className="flex items-center gap-[8px] text-[0.85rem] max-[510px]:text-[0.78rem] py-[5%] border-t border-[var(--line)]">
                <Icon name="cal" />
                Digital test drive
                <span className="ml-auto text-[#008675] inline-flex max-[510px]:hidden">
                  <Icon name="tick" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
