import { Icon } from "@/components/ui/icon";
import { SITE_CONFIG } from "@/constants/site";
import { DEALER_FAQ } from "@/data/home";

export function FaqSection() {
  return (
    <section id="faq" className="light bg-[#f4f6f9]">
      <div className="container split w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto py-[clamp(70px,6.7vw,112px)] max-[760px]:py-[62px] grid grid-cols-[38%_1fr] max-[980px]:grid-cols-[37%_1fr] max-[760px]:flex max-[760px]:flex-col max-[760px]:items-stretch gap-[9%] max-[980px]:gap-[6%] max-[760px]:gap-[32px] items-start">
        <div className="left">
          <div className="label flex items-center text-[0.78rem] max-[760px]:text-[0.715rem] font-bold tracking-[0.127em] uppercase gap-[10px] text-[#d73c26] mb-[19px] max-[760px]:mb-[15px]">
            FAQ
          </div>
          <h2 className="text-[clamp(2.35rem,3.6vw,3.6rem)] max-[760px]:text-[2.25rem] font-bold">
            Dealer questions.
          </h2>
          <p className="text-[var(--p)] text-[1.1rem] max-[760px]:text-[1.05rem] leading-[1.65] tracking-[-0.015em] mt-[20px] max-[760px]:mt-[15px] max-w-[440px]">
            Have a question about your store?
          </p>
          <a
            className="link inline-flex items-center justify-center gap-[8px] tracking-[-0.023em] font-bold text-[#ce3d25] leading-[1.5] hover:underline hover:underline-offset-[4px] mt-[24px]"
            href={SITE_CONFIG.phoneHref}
          >
            <Icon name="phone" />
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>

        <div id="questions" className="details">
          {DEALER_FAQ.map((item) => (
            <details
              key={item.question}
              className="border-b border-[#cdd5dd] first:border-t"
            >
              <summary className="faq-summary flex items-center justify-between gap-[17px] text-[1.17rem] max-[760px]:text-[1.05rem] font-bold tracking-[-0.03em] leading-[1.4] py-[25px] max-[760px]:py-[21px] hover:text-[var(--action)]">
                {item.question}
              </summary>
              <p className="text-[var(--p)] text-[1.02rem] leading-[1.65] tracking-[-0.015em] pr-[5%] pb-[26px]">
                {item.hasDemoLink ? (
                  <>
                    Your quote depends on the products and services you select.{" "}
                    <a href={SITE_CONFIG.demoUrl} className="underline">
                      Request a demo
                    </a>{" "}
                    to review your store’s needs, included tools and any third-party fees.
                  </>
                ) : (
                  item.answer
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
