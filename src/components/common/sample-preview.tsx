import { Icon } from "@/components/ui/icon";
import { SAMPLE_CARS, SAMPLE_MILEAGE } from "@/constants/site";
import { EXAMPLE_RATINGS } from "@/data/home";
import { PRODUCTS, SCREEN_TITLES } from "@/data/products";

function MiniCar() {
  return (
    <div className="mini-car flex items-center gap-[12px] max-[980px]:gap-[7px] bg-[#f2f5f9] rounded-[9px] p-[10px] mb-[17px] text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
      <img
        loading="lazy"
        alt=""
        src="/images/stock-0.webp"
        className="w-[19%] max-w-[69px] rounded-[5px] object-cover aspect-[1.6]"
      />
      <div className="flex-1">
        <strong>{SAMPLE_CARS[0]}</strong>
        <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
          Stock #Z2418 &nbsp; · &nbsp; 18,420 km
        </small>
      </div>
    </div>
  );
}

function Chip({ text, warn = false }: { text: string; warn?: boolean }) {
  return (
    <span
      className={`chip text-[0.75rem] rounded-[5px] px-[8px] py-[3px] max-[510px]:px-[5px] font-bold whitespace-nowrap inline-flex ${
        warn ? "text-[#954607] bg-[#fff1d5]" : "bg-[#e3f7ed] text-[#067455]"
      }`}
    >
      {text}
    </span>
  );
}

function RatingLine({
  source,
  rating,
  topic,
}: {
  source: "Google" | "Facebook";
  rating: number;
  topic: string;
}) {
  return (
    <div className="review-line flex items-center gap-[9px] py-[11px] leading-[1.35] text-[0.9rem] max-[760px]:text-[0.86rem] tracking-[-0.02em] border-b border-[#dce3ef] last:border-0">
      <span
        className={`network grid place-items-center flex-none w-[28px] h-[28px] rounded-full leading-none font-bold max-[405px]:hidden ${
          source === "Google"
            ? "bg-white border border-[#e1e7ef] text-[#215fc6] text-[1.1rem]"
            : "bg-[#1965d8] text-white font-[Arial,sans-serif] border-none lowercase text-[1.45rem]"
        }`}
      >
        {source[0]}
      </span>
      <span className="flex-1">
        <strong>{topic}</strong>
        <small className="block text-[#58687b] text-[0.84rem]">{source}</small>
      </span>
      {rating ? (
        <span
          className="rating inline-block whitespace-nowrap text-[#d78402] text-[0.91rem] tracking-[0.065em] leading-[1.2]"
          aria-label={`${rating} of 5 stars`}
        >
          {"★".repeat(rating)}
          <i className="not-italic text-[#d3dae4]">{"★".repeat(5 - rating)}</i>
        </span>
      ) : (
        <Chip text="Recommends" />
      )}
    </div>
  );
}

function SceneContent({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <div className="stock-head flex items-center justify-between gap-[12px] text-[#4d617e] font-semibold text-[0.75rem] bg-[#f3f6fa] rounded-[5px] py-[5px] px-[10px]">
            <b>Vehicle</b>
            <b className="max-[380px]:hidden">Status</b>
          </div>
          {SAMPLE_CARS.map((car, i) => (
            <div
              key={car}
              className="stock-row flex items-center gap-[12px] max-[980px]:gap-[7px] text-[0.88rem] max-[980px]:text-[0.8rem] max-[510px]:text-[0.79rem] tracking-[-0.022em] border-b border-[#e9eef3] py-[9px] last:border-0"
            >
              <img
                loading="lazy"
                alt=""
                src={`/images/stock-${i}.webp`}
                className="w-[19%] max-[980px]:w-[17%] max-[510px]:w-[19%] max-w-[69px] rounded-[5px] object-cover aspect-[1.6]"
              />
              <div className="flex-1">
                <strong>{car}</strong>
                <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
                  #Z{2418 + i} &nbsp; · &nbsp; {SAMPLE_MILEAGE[i]}
                </small>
              </div>
              <span className="max-[380px]:hidden">
                <Chip text={i === 2 ? "In prep" : "In stock"} warn={i === 2} />
              </span>
            </div>
          ))}
        </>
      );

    case 1:
      return (
        <div className="listing-preview">
          <img
            loading="lazy"
            alt=""
            src="/images/stock-0.webp"
            className="h-[178px] w-full object-cover object-[50%_54%] rounded-[9px]"
          />
          <div className="relative mt-[14px]">
            <b>{SAMPLE_CARS[0]}</b>
            <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
              Competition &nbsp; · &nbsp; 18,420 km
            </small>
            <span className="inline-block bg-[#145fe7] text-white rounded-[6px] text-[0.8rem] py-[6px] px-[10px] mt-[8px]">
              Request a test drive
            </span>
          </div>
        </div>
      );

    case 2:
      return (
        <>
          <div className="person flex items-center gap-[12px] pt-[7px] pb-[26px] text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            <div className="bg-[#e9e6f8] text-[#5139a7] p-[10px] rounded-full font-bold">JT</div>
            <div>
              <strong>Jordan T.</strong>
              <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
                Meta inquiry
              </small>
            </div>
            <div className="ml-auto">
              <Chip text="Assigned" />
            </div>
          </div>
          <MiniCar />
          <div className="note flex items-center gap-[12px] py-[11px] text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            <span className="text-[#1261cb] inline-flex">
              <Icon name="cal" className="w-[22px] h-[22px]" />
            </span>
            <div>
              <b>Test drive confirmed</b>
              <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
                Today, 3:30 pm &nbsp; · &nbsp; Showroom
              </small>
            </div>
          </div>
        </>
      );

    case 3:
      return (
        <>
          <MiniCar />
          <div className="record text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            <small className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
              Deal #D2418
            </small>
            {[
              ["Customer", "Jordan T."],
              ["Dealertrack", "Imported"],
              ["Warranty provider", "Lubrico"],
              ["Bill of sale", "Prepared"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-[12px] border-b border-[#e9eef3] py-[9px] last:border-0"
              >
                <span>{label}</span>
                <b>{val}</b>
              </div>
            ))}
          </div>
        </>
      );

    case 4:
      return (
        <>
          <MiniCar />
          <div className="channels text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            {["Dealer website", "AutoTrader", "CarGurus", "Facebook Marketplace"].map((ch) => (
              <div
                key={ch}
                className="flex items-center justify-between gap-[12px] border-b border-[#e9eef3] py-[9px] last:border-0"
              >
                <span>{ch}</span>
                <Chip text="Published" />
              </div>
            ))}
          </div>
        </>
      );

    case 5:
      return (
        <>
          <MiniCar />
          <div className="docs text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            {[
              ["Bill of sale", "Sales"],
              ["Warranty agreement", "F&I"],
              ["Delivery acknowledgement", "Delivery"],
            ].map(([doc, tag]) => (
              <div
                key={doc}
                className="flex items-center gap-[12px] border-b border-[#e9eef3] py-[14px] last:border-0"
              >
                <span className="text-[#1261cb] inline-flex">
                  <Icon name="file" className="w-[22px] h-[22px]" />
                </span>
                <span>{doc}</span>
                <small className="ml-auto bg-[#eaf3ff] text-[#185ab7] py-[3px] px-[6px] rounded-[5px] text-[0.78rem] max-[380px]:hidden">
                  {tag}
                </small>
              </div>
            ))}
          </div>
        </>
      );

    case 6:
      return (
        <>
          {EXAMPLE_RATINGS.slice(0, 3).map((item) => (
            <RatingLine
              key={`${item.source}-${item.topic}`}
              source={item.source}
              rating={item.rating}
              topic={item.topic}
            />
          ))}
          <div className="note flex items-center gap-[12px] py-[11px] text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            <span className="text-[#1261cb] inline-flex">
              <Icon name="chat" className="w-[22px] h-[22px]" />
            </span>
            <b>Review request sent</b>
          </div>
        </>
      );

    case 7:
    default:
      return (
        <>
          <MiniCar />
          <div className="channels text-[0.88rem] max-[980px]:text-[0.8rem] tracking-[-0.022em]">
            {["VIN scan", "Vehicle photos", "Driver acceptance"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-[12px] border-b border-[#e9eef3] py-[9px] last:border-0"
              >
                <span>{item}</span>
                <Chip text="Saved" />
              </div>
            ))}
          </div>
        </>
      );
  }
}

export function SamplePreview({
  index,
  inTour = false,
}: {
  index: number;
  inTour?: boolean;
}) {
  const artGradient =
    index === 1 || index === 4
      ? "bg-[linear-gradient(140deg,#e1f3f0,#d9e9ee)]"
      : index === 5 || index === 2
      ? "bg-[linear-gradient(140deg,#edeaf9,#e0e8f6)]"
      : "bg-[linear-gradient(145deg,#dee8f5,#eaf0f7_60%,#e1edf3)]";

  return (
    <div
      className={`art ${artGradient} rounded-[22px] max-[760px]:rounded-[15px] grid place-items-center overflow-hidden text-[var(--ink)] ${
        inTour
          ? "min-h-[362px] max-[760px]:min-h-0 p-[4%] max-[760px]:p-0"
          : "min-h-[407px] max-[980px]:min-h-[350px] max-[760px]:min-h-0 p-[6%] max-[1180px]:p-[4%] max-[760px]:p-[5%]"
      }`}
    >
      <div
        className={`sample w-full max-w-[590px] max-[760px]:max-w-full flex self-center rounded-[13px] overflow-hidden bg-white border border-[#d5deea] text-left ${
          inTour
            ? "min-h-[315px] max-[760px]:min-h-0 max-[760px]:shadow-none shadow-[0_9px_30px_#243b5e23,0_3px_5px_#243b5e08]"
            : "min-h-[315px] max-[980px]:min-h-[265px] shadow-[0_9px_30px_#243b5e23,0_3px_5px_#243b5e08]"
        }`}
        role="img"
        aria-label={`Illustrative ${SCREEN_TITLES[index].toLowerCase()} with sample data`}
      >
        <div
          className={`sample-nav bg-[#0d1c32] w-[12%] flex-none flex flex-col items-center gap-[4px] py-[14px] ${
            inTour
              ? "max-[980px]:hidden max-[760px]:hidden"
              : "max-[980px]:hidden max-[760px]:flex max-[510px]:hidden"
          }`}
        >
          <img
            src="/images/zop.png"
            alt=""
            className="w-[70%] max-[1180px]:w-[75%] mt-[4px] mb-[14px]"
          />
          {PRODUCTS.map((p, j) => (
            <span
              key={p.id}
              className={`grid w-[70%] h-[29px] place-items-center rounded-[6px] ${
                j === index ? "bg-[#155fe8] text-white" : "text-[#c3d1df]"
              }`}
            >
              <Icon name={p.icon} className="w-[17px] h-[17px]" />
            </span>
          ))}
        </div>
        <div
          className={`sample-main flex-1 min-w-0 ${
            inTour
              ? "p-[4%] max-[760px]:py-[13px] max-[760px]:px-[14px]"
              : "p-[4%] max-[1180px]:p-[3.4%] max-[980px]:p-[4%] max-[760px]:p-[5%]"
          }`}
        >
          <div
            className={`sample-title flex items-center justify-between gap-[12px] tracking-[-0.04em] ${
              inTour
                ? "text-[1.16rem] mb-[16px] max-[760px]:text-[1rem] max-[760px]:mb-[9px]"
                : "text-[1.16rem] mb-[16px]"
            }`}
          >
            <b>{SCREEN_TITLES[index]}</b>
            <span className="block text-[#566478] text-[0.78rem] tracking-[-0.015em] font-normal">
              Sample
            </span>
          </div>
          <SceneContent index={index} />
        </div>
      </div>
    </div>
  );
}
