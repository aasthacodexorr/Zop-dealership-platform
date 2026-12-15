"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { useModals } from "@/components/common/modal-context";
import { SITE_CONFIG } from "@/constants/site";
import { PRODUCTS } from "@/data/products";

export function Header() {
  const pathname = usePathname();
  const { openCatalog } = useModals();
  const [navOpen, setNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const dropRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeAll = useCallback(() => {
    setNavOpen(false);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("#burger, #products, .menu button")) return;
      if (!target.closest("nav") || target.closest("a")) {
        closeAll();
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("header")) {
        closeAll();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
          dropRef.current?.focus();
        } else if (navOpen) {
          closeAll();
          burgerRef.current?.focus();
        }
      }
    };

    const mq = window.matchMedia("(max-width: 980px)");
    const handleMediaChange = () => closeAll();

    document.addEventListener("click", handleClick);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);
    mq.addEventListener("change", handleMediaChange);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
      mq.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen, navOpen, closeAll]);

  const isHome = pathname === "/";

  return (
    <header
      ref={headerRef}
      className="h-[var(--head)] sticky top-0 bg-[#060a10] text-white z-10 border-b border-[#ffffff20]"
    >
      <div className="container bar w-[min(86%,1320px)] max-[1180px]:w-[89%] max-[980px]:w-[90%] max-[760px]:w-[89%] max-[380px]:w-[92%] min-[981px]:max-[1140px]:w-[93%] min-[981px]:max-[1200px]:w-[94%] mx-auto h-full flex items-center justify-between gap-[3%] min-[981px]:max-[1140px]:gap-[2%] min-[981px]:max-[1200px]:gap-[1.8%]">
        <Link
          href={isHome ? "#top" : "/"}
          aria-label="ZOP Dealer home"
          className="logo block w-[107px] max-[980px]:w-[95px] max-[760px]:w-[87px] max-[380px]:w-[78px] min-[981px]:max-[1200px]:w-[92px] flex-none"
        >
          <img src="/images/zop.png" alt="ZOP" className="w-full h-auto" />
        </Link>

        <nav
          id="nav"
          aria-label="Main"
          className={`${
            navOpen
              ? "open max-[980px]:flex max-[980px]:flex-col max-[980px]:gap-0 max-[980px]:items-stretch"
              : "max-[980px]:hidden"
          } flex items-center gap-[clamp(24px,2.6vw,48px)] min-[981px]:max-[1140px]:gap-[19px] min-[981px]:max-[1200px]:gap-[clamp(13px,1.6vw,19px)] relative text-[0.952rem] min-[981px]:max-[1200px]:text-[0.91rem] tracking-[-0.018em] font-medium max-[980px]:absolute max-[980px]:top-full max-[980px]:left-0 max-[980px]:right-0 max-[980px]:bg-[#0b1320] max-[980px]:max-h-[calc(100dvh-var(--head))] max-[980px]:overflow-auto max-[980px]:pt-[10px] max-[980px]:px-[5%] max-[980px]:pb-[20px] max-[980px]:border-t max-[980px]:border-[#ffffff21] max-[980px]:shadow-[0_20px_60px_#0003]`}
        >
          <button
            ref={dropRef}
            id="products"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-[7px] hover:text-[#ff876e] transition-colors duration-[180ms] max-[980px]:-order-2 max-[980px]:justify-between max-[980px]:py-[16px] max-[980px]:px-[3px] max-[980px]:border-b max-[980px]:border-[#ffffff1e] max-[980px]:text-[1.04rem]"
          >
            Platform{" "}
            <span
              className={`inline-flex transition-transform duration-200 ${
                menuOpen ? "rotate-180" : ""
              }`}
            >
              <Icon name="down" className="w-[15px] h-[15px]" />
            </span>
          </button>

          <Link
            href="/journey"
            aria-current={pathname === "/journey" ? "page" : undefined}
            className={`hover:text-[#ff876e] transition-colors duration-[180ms] max-[980px]:py-[16px] max-[980px]:px-[3px] max-[980px]:border-b max-[980px]:border-[#ffffff1e] max-[980px]:text-[1.04rem] ${
              pathname === "/journey" ? "text-[#ff856b]" : ""
            }`}
          >
            Vehicle journey
          </Link>
          <Link
            href={isHome ? "#integrations" : "/#integrations"}
            className="hover:text-[#ff876e] transition-colors duration-[180ms] max-[980px]:py-[16px] max-[980px]:px-[3px] max-[980px]:border-b max-[980px]:border-[#ffffff1e] max-[980px]:text-[1.04rem]"
          >
            Integrations
          </Link>
          <Link
            href="/mobile-app"
            aria-current={pathname === "/mobile-app" ? "page" : undefined}
            className={`hover:text-[#ff876e] transition-colors duration-[180ms] max-[980px]:py-[16px] max-[980px]:px-[3px] max-[980px]:border-b max-[980px]:border-[#ffffff1e] max-[980px]:text-[1.04rem] ${
              pathname === "/mobile-app" ? "text-[#ff856b]" : ""
            }`}
          >
            Mobile app
          </Link>
          <Link
            href="/reviews"
            aria-current={pathname === "/reviews" ? "page" : undefined}
            className={`hover:text-[#ff876e] transition-colors duration-[180ms] max-[980px]:py-[16px] max-[980px]:px-[3px] max-[980px]:border-b max-[980px]:border-[#ffffff1e] max-[980px]:text-[1.04rem] ${
              pathname === "/reviews" ? "text-[#ff856b]" : ""
            }`}
          >
            Reviews
          </Link>

          <div
            className="menu absolute w-[575px] top-[calc(50%+var(--head)*0.5-3px)] left-[-26px] rounded-b-[16px] bg-white p-[16px] shadow-[0_26px_44px_#030b1d33] grid grid-cols-2 text-[var(--ink)] max-[980px]:-order-1 max-[980px]:static max-[980px]:shadow-none max-[980px]:w-full max-[980px]:rounded-[9px] max-[980px]:p-[8px] max-[760px]:grid-cols-1"
            id="menu"
            hidden={!menuOpen}
          >
            {PRODUCTS.map((p) => {
              const active = pathname === `/${p.id}`;
              return (
                <Link
                  key={p.id}
                  href={`/${p.id}`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex gap-[12px] items-center py-[15px] px-[12px] max-[760px]:py-[10px] text-left rounded-[10px] leading-[1.4] hover:bg-[#f4f6fa] ${
                    active ? "bg-[#f0f5f9]" : ""
                  }`}
                >
                  <span className="text-[var(--action)] text-[1.2rem] inline-flex">
                    <Icon name={p.icon} />
                  </span>
                  <span>
                    <strong className="text-[0.98rem]">{p.name}</strong>
                    <small className="text-[0.83rem] max-[980px]:text-[0.8rem] max-[760px]:hidden block font-normal mt-[3px] text-[var(--sub)]">
                      {p.subtitle}
                    </small>
                  </span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                closeAll();
                openCatalog("");
              }}
              className="flex gap-[12px] items-center py-[15px] px-[12px] text-left rounded-none col-span-full border-t border-[var(--line)] pb-[6px] mt-[8px] font-bold hover:bg-[#f4f6fa]"
            >
              <span className="text-[var(--action)] text-[1.2rem] inline-flex">
                <Icon name="search" />
              </span>
              Browse all features
            </button>
          </div>

          <a
            href={SITE_CONFIG.phoneHref}
            className="call mobile-call hidden max-[760px]:flex items-center gap-[8px] whitespace-nowrap py-[16px] px-[3px] text-[1.04rem] border-none"
          >
            <Icon name="phone" className="w-[17px]" />
            {SITE_CONFIG.phoneDisplay}
          </a>
        </nav>

        <div className="actions flex items-center justify-between gap-[clamp(15px,2.3vw,38px)] min-[981px]:max-[1140px]:gap-[17px] min-[981px]:max-[1200px]:gap-[15px] max-[760px]:gap-[13px]">
          <a
            href={SITE_CONFIG.phoneHref}
            className="call flex items-center gap-[8px] whitespace-nowrap text-[0.952rem] min-[981px]:max-[1200px]:text-[0.91rem] tracking-[-0.018em] font-medium hover:text-[#ff876e] transition-colors duration-[180ms] max-[760px]:hidden"
          >
            <Icon name="phone" className="w-[17px]" />
            {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            className="btn small inline-flex items-center justify-center font-bold tracking-[-0.02em] text-white bg-[#f64c33] hover:bg-[#e03f27] hover:-translate-y-[2px] active:translate-y-0 border border-transparent rounded-[8px] text-[0.929rem] max-[760px]:text-[0.875rem] leading-none min-h-[44px] max-[760px]:min-h-[40px] px-[21px] max-[760px]:px-[16px] max-[380px]:px-[12px] min-[981px]:max-[1200px]:px-[16px] whitespace-nowrap transition-[background,transform,border] duration-200 gap-[11px]"
            href={SITE_CONFIG.demoUrl}
          >
            Book a demo
          </a>
          <button
            ref={burgerRef}
            id="burger"
            type="button"
            aria-label={navOpen ? "Close navigation" : "Open navigation"}
            aria-controls="nav"
            aria-expanded={navOpen}
            onClick={(e) => {
              e.stopPropagation();
              setNavOpen((prev) => {
                const next = !prev;
                if (!next) setMenuOpen(false);
                return next;
              });
            }}
            className="hidden max-[980px]:grid place-items-center w-[34px] h-[44px]"
          >
            <Icon name={navOpen ? "x" : "menu"} className="w-[26px] h-[26px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
