"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useModals } from "@/components/common/modal-context";
import { SITE_CONFIG } from "@/constants/site";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  const pathname = usePathname();
  const { openCatalog } = useModals();
  const isHome = pathname === "/";

  return (
    <footer className="bg-[#080f19] text-white text-[0.94rem] text-[#d8e0eb] border-t border-[#25303e]">
      <div className="container w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] mx-auto">
        <div className="foot-main flex items-center justify-between py-[48px] max-[760px]:py-[37px] max-[760px]:pb-[30px] gap-[30px] max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-[25px]">
          <Link
            href={isHome ? "#top" : "/"}
            aria-label="ZOP Dealer home"
            className="logo block w-[95px] flex-none"
          >
            <img src="/images/zop.png" alt="ZOP" className="w-full h-auto" />
          </Link>
          <div className="flex items-center gap-[26px] max-[760px]:gap-[16px_23px] flex-wrap">
            <Link href={isHome ? "#platform" : "/#platform"} className="hover:text-[#ff876e]">
              Platform
            </Link>
            <Link href="/journey" className="hover:text-[#ff876e]">
              Vehicle journey
            </Link>
            <Link href={isHome ? "#faq" : "/#faq"} className="hover:text-[#ff876e]">
              FAQ
            </Link>
            <Link href={isHome ? "#integrations" : "/#integrations"} className="hover:text-[#ff876e]">
              Integrations
            </Link>
            <Link href={isHome ? "#mobile" : "/#mobile"} className="hover:text-[#ff876e]">
              Mobile app
            </Link>
            <button
              type="button"
              onClick={() => openCatalog("")}
              className="hover:text-[#ff876e]"
            >
              All features
            </button>
            <a href={SITE_CONFIG.helpCenterUrl} className="hover:text-[#ff876e]">
              Help centre
            </a>
          </div>
        </div>

        <div
          className="foot-products flex max-[760px]:grid max-[760px]:grid-cols-2 gap-[14px_3%] max-[760px]:gap-[16px] items-center flex-wrap text-[0.94rem] text-[#c7d2e1] border-t border-[#25303e] py-[28px]"
          aria-label="Products"
        >
          {PRODUCTS.map((p) => {
            const active = pathname === `/${p.id}`;
            return (
              <Link
                key={p.id}
                href={`/${p.id}`}
                aria-current={active ? "page" : undefined}
                className={`hover:text-[#ff876e] ${active ? "text-[#ff917f]" : ""}`}
              >
                {p.name}
              </Link>
            );
          })}
        </div>

        <div className="foot-small flex items-center justify-between border-t border-[#25303e] pt-[25px] pb-[35px] text-[#a4b1bf] text-[0.87rem] max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-[12px]">
          <span>{SITE_CONFIG.copyright}</span>
          <div className="flex items-center gap-[26px] max-[760px]:gap-[16px_23px] flex-wrap">
            <a href={SITE_CONFIG.privacyUrl} className="hover:text-[#ff876e]">
              Privacy policy
            </a>
            <a href={SITE_CONFIG.termsUrl} className="hover:text-[#ff876e]">
              Terms of service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
