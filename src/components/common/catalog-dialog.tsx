"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { useModals } from "@/components/common/modal-context";
import { PRODUCTS } from "@/data/products";

const normalizeSearch = (value: string) =>
  value.toLowerCase().replace(/[-’'&.]/g, "");

export function CatalogDialog() {
  const { catalogOpen, catalogQuery, setCatalogQuery, closeCatalog } = useModals();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (catalogOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (window.innerWidth > 700) {
        inputRef.current?.focus();
      } else {
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [catalogOpen]);

  const { filteredSections, totalCount } = useMemo(() => {
    const terms = normalizeSearch(catalogQuery).trim().split(/\s+/).filter(Boolean);
    let count = 0;

    const sections = PRODUCTS.map((product) => {
      const matched = product.features.filter((feature) => {
        const haystack = normalizeSearch(
          `${product.name} ${feature.name} ${feature.description} ${feature.keywords ?? ""}`
        );
        return terms.every((term) => haystack.includes(term));
      });
      count += matched.length;
      return { product, features: matched };
    }).filter((section) => section.features.length > 0);

    return { filteredSections: sections, totalCount: count };
  }, [catalogQuery]);

  useEffect(() => {
    if (resultsRef.current) {
      resultsRef.current.scrollTop = 0;
    }
  }, [catalogQuery]);

  return (
    <dialog
      ref={dialogRef}
      id="catalog"
      aria-labelledby="cat-title"
      className="w-[min(92vw,750px)] overflow-hidden"
      onClose={closeCatalog}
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
          closeCatalog();
        }
      }}
    >
      <div className="dialog-top flex items-center justify-between py-[19px] px-[27px] max-[760px]:py-[12px] max-[760px]:px-[17px] border-b border-[var(--line)] font-bold text-[0.95rem]">
        <h2 id="cat-title" className="text-[1.55rem] font-bold">
          All features
        </h2>
        <button
          ref={closeBtnRef}
          type="button"
          className="x grid place-items-center bg-[#edf2f7] hover:bg-[#dce5ef] w-[36px] h-[36px] rounded-full"
          aria-label="Close features"
          onClick={closeCatalog}
        >
          <Icon name="x" />
        </button>
      </div>

      <div className="catalog-input py-[20px] px-[28px] pb-[10px] max-[760px]:pt-[17px] max-[760px]:px-[16px] max-[760px]:pb-[10px]">
        <label className="flex gap-[10px] rounded-[10px] border border-[#bec8d4] p-[12px] max-[380px]:p-[8px] items-center focus-within:shadow-[0_0_0_2px_#007f84]">
          <Icon name="search" />
          <input
            ref={inputRef}
            id="search"
            type="search"
            value={catalogQuery}
            onChange={(e) => setCatalogQuery(e.target.value)}
            placeholder="Search features, integrations or tasks"
            aria-label="Search features"
            autoComplete="off"
            className="w-full min-w-0 outline-0"
          />
        </label>
        <span
          id="counter"
          aria-live="polite"
          className="block text-[0.88rem] text-[var(--sub)] mt-[12px]"
        >
          {totalCount} {totalCount === 1 ? "feature" : "features"}
        </span>
      </div>

      <div
        ref={resultsRef}
        id="results"
        className="px-[28px] pb-[25px] max-[760px]:px-[16px] max-[760px]:pb-[15px] max-h-[calc(90dvh-205px)] overflow-auto"
      >
        {filteredSections.length > 0 ? (
          filteredSections.map(({ product, features }, idx) => (
            <section key={product.id} className={idx > 0 ? "mt-[21px]" : ""}>
              <h3 className="flex gap-[9px] items-center text-[var(--ink)] bg-[#f1f5fa] py-[14px] px-[15px] max-[760px]:text-[1.08rem] max-[760px]:p-[12px] max-[760px]:gap-[6px] rounded-[8px] text-[1.25rem] tracking-[-0.04em] font-bold">
                <span className="text-[var(--action)] inline-flex">
                  <Icon name={product.icon} className="w-[22px]" />
                </span>
                {product.name}
                <Link
                  href={`/${product.id}`}
                  aria-label={`Explore ${product.name}`}
                  onClick={closeCatalog}
                  className="ml-auto text-[#af3420] text-[0.875rem] tracking-[-0.01em] underline underline-offset-[3px]"
                >
                  Explore
                </Link>
              </h3>
              {features.map((f) => (
                <article
                  key={`${product.id}-${f.name}`}
                  className="py-[15px] px-[3px] border-b border-[var(--line)]"
                >
                  <strong>{f.name}</strong>
                  <p className="text-[1rem] mt-[3px] text-[var(--p)] leading-[1.65] tracking-[-0.015em]">
                    {f.description}
                  </p>
                </article>
              ))}
            </section>
          ))
        ) : (
          <p className="empty text-[var(--p)] text-[1rem] mt-[3px]">
            No matching features. Try “VIN”, “delivery” or “Dealertrack”.
          </p>
        )}
      </div>
    </dialog>
  );
}
