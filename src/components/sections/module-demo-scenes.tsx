"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { DemoScene } from "@/types";

function DemoCar({ tag }: { tag: string }) {
  return (
    <div className="demo-car flex items-center gap-[15px] mb-[16px]">
      <img
        src="/images/stock-0.webp"
        alt=""
        className="w-[21%] max-w-[110px] aspect-[1.55] object-cover rounded-[9px]"
      />
      <div className="flex-1">
        <strong>2024 BMW M4</strong>
        <small>Competition · #Z2418</small>
      </div>
      <span className="mini-tag text-[0.845rem] tracking-[-0.012em] py-[5px] px-[10px] leading-[1.35] inline-block text-[#006554] bg-[#dcf6ed] rounded-[6px] font-bold">
        {tag}
      </span>
    </div>
  );
}

function MiniTag({
  text,
  tone = "green",
}: {
  text: string;
  tone?: "green" | "blue" | "orange";
}) {
  const toneClass =
    tone === "blue"
      ? "bg-[#e7f1ff] text-[#1758ab]"
      : tone === "orange"
      ? "bg-[#fff0df] text-[#984509]"
      : "bg-[#dcf6ed] text-[#006554]";

  return (
    <span
      className={`mini-tag text-[0.845rem] tracking-[-0.012em] py-[5px] px-[10px] leading-[1.35] inline-block rounded-[6px] font-bold ${toneClass}`}
    >
      {text}
    </span>
  );
}

function ReviewsRequestScene() {
  const [mood, setMood] = useState<"happy" | "sad" | null>(null);
  const [choiceNote, setChoiceNote] = useState("");

  const moodNote =
    mood === "sad"
      ? "We’re sorry to hear that. What could we improve?"
      : mood === "happy"
      ? "Thanks for visiting. What went well?"
      : "Try either response to preview the next step.";

  return (
    <div className="demo-mood text-center">
      <strong className="block text-[1.28rem]">How was your experience?</strong>
      <div
        role="group"
        aria-label="Sample customer experience"
        className="flex items-center gap-[11px] justify-center my-[16px] mx-auto"
      >
        <button
          type="button"
          data-mood="happy"
          aria-pressed={mood === "happy"}
          onClick={() => {
            setMood("happy");
            setChoiceNote("");
          }}
          className={`min-w-[32%] border rounded-[11px] p-[12px] tracking-[-0.02em] text-[0.95rem] font-bold ${
            mood === "happy"
              ? "border-[#225db2] bg-[#f1f6ff] text-[#104d9e]"
              : "border-[#d8e0ec] text-[#253a56] hover:bg-[#f4f8fb] hover:border-[#92a6c0]"
          }`}
        >
          <span className="flex justify-center mx-auto mb-[4px] text-[#088977] text-[1.75rem]">
            <Icon name="happy" />
          </span>
          Happy
        </button>
        <button
          type="button"
          data-mood="sad"
          aria-pressed={mood === "sad"}
          onClick={() => {
            setMood("sad");
            setChoiceNote("");
          }}
          className={`min-w-[32%] border rounded-[11px] p-[12px] tracking-[-0.02em] text-[0.95rem] font-bold ${
            mood === "sad"
              ? "border-[#225db2] bg-[#f1f6ff] text-[#104d9e]"
              : "border-[#d8e0ec] text-[#253a56] hover:bg-[#f4f8fb] hover:border-[#92a6c0]"
          }`}
        >
          <span className="flex justify-center mx-auto mb-[4px] text-[#df6035] text-[1.75rem]">
            <Icon name="sad" />
          </span>
          Unhappy
        </button>
      </div>
      <span className="mood-note block text-[0.92rem] text-[#445971]" aria-live="polite">
        {moodNote}
      </span>
      <div
        className="demo-choices flex items-center gap-[11px] justify-center my-[16px] mx-auto"
        hidden={mood === null}
      >
        <button
          type="button"
          onClick={() =>
            setChoiceNote("Example only. The buyer would open Google to write a public review.")
          }
          className="border border-[#d8e0ec] rounded-[11px] p-[12px] text-[#253a56] tracking-[-0.02em] text-[0.89rem] leading-[1.2] font-bold hover:bg-[#f4f8fb] hover:border-[#92a6c0]"
        >
          Google review
        </button>
        <button
          type="button"
          onClick={() =>
            setChoiceNote(
              "Example only. The buyer would open a private form for the dealership."
            )
          }
          className="border border-[#d8e0ec] rounded-[11px] p-[12px] text-[#253a56] tracking-[-0.02em] text-[0.89rem] leading-[1.2] font-bold hover:bg-[#f4f8fb] hover:border-[#92a6c0]"
        >
          Private feedback
        </button>
      </div>
      <small className="choice-note leading-[1.45]" aria-live="polite">
        {choiceNote}
      </small>
    </div>
  );
}

export function ModuleDemoSceneContent({ kind }: { kind: DemoScene["kind"] }) {
  switch (kind) {
    case "inventory-valuation":
      return (
        <>
          <DemoCar tag="In stock" />
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            CARFAX market value
            <small className="font-normal">Sample values in CAD</small>
          </div>
          <div className="demo-bars">
            <div className="flex items-center flex-wrap gap-[8px] justify-between py-[10px]">
              <span>Wholesale</span>
              <b>$74,500</b>
              <div className="w-full h-[10px] rounded-[10px] bg-[#edf2f7] overflow-hidden">
                <i className="block h-full bg-[#256ed8] rounded-[10px]" style={{ width: "76%" }} />
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-[8px] justify-between py-[10px]">
              <span>Retail</span>
              <b>$86,200</b>
              <div className="w-full h-[10px] rounded-[10px] bg-[#edf2f7] overflow-hidden">
                <i className="block h-full bg-[#13aa98] rounded-[10px]" style={{ width: "91%" }} />
              </div>
            </div>
          </div>
        </>
      );

    case "inventory-purchase":
      return (
        <>
          <DemoCar tag="Paid" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="car" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="car" />
              </span>
              <span className="flex-1">Purchased at</span>
              <b className="text-[0.95rem]">Auction</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="folder" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="folder" />
              </span>
              <span className="flex-1">Purchase invoice</span>
              <MiniTag text="Attached" tone="blue" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="file" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="file" />
              </span>
              <span className="flex-1">Title received</span>
              <MiniTag text="Yes" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="sync" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="sync" />
              </span>
              <span className="flex-1">Title transfer</span>
              <MiniTag text="Pending" tone="orange" />
            </div>
          </div>
        </>
      );

    case "inventory-expenses":
      return (
        <>
          <DemoCar tag="In stock" />
          <div className="demo-values grid grid-cols-2 gap-[14px] mb-[12px]">
            <div className="border border-[#d2efe9] rounded-[11px] p-[15px] bg-[#effbf7]">
              <small>Purchase</small>
              <strong className="text-[1.35rem]">$79,500</strong>
            </div>
            <div className="border border-[#e4e9f1] rounded-[11px] p-[15px] bg-[#f8faff]">
              <small>Expenses</small>
              <strong className="text-[1.35rem]">$500</strong>
            </div>
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="scan" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="scan" />
            </span>
            <div>
              <strong className="text-[1rem]">Detailing receipt · $175</strong>
              <small>AI captured the amount for review</small>
            </div>
          </div>
        </>
      );

    case "websites-search":
      return (
        <>
          <div className="demo-search flex items-center text-[#536980] bg-[#f4f7fb] rounded-[9px] gap-[10px] mb-[15px] p-[12px]">
            <span data-i="search" className="inline-flex">
              <Icon name="search" />
            </span>
            Search by make or model
            <span data-i="filter" className="ml-auto inline-flex">
              <Icon name="filter" />
            </span>
          </div>
          <div className="demo-results grid grid-cols-2 gap-[14px]">
            <div>
              <img
                src="/images/stock-0.webp"
                alt=""
                className="w-full rounded-[9px] aspect-[1.88] object-cover mb-[9px]"
              />
              <strong>BMW M4</strong>
              <small>18,420 km</small>
              <b className="block text-[#164c88] text-[1.05rem] mt-[3px]">$85,900</b>
            </div>
            <div>
              <img
                src="/images/stock-3.webp"
                alt=""
                className="w-full rounded-[9px] aspect-[1.88] object-cover mb-[9px]"
              />
              <strong>Honda Civic</strong>
              <small>12,605 km</small>
              <b className="block text-[#164c88] text-[1.05rem] mt-[3px]">$28,400</b>
            </div>
          </div>
        </>
      );

    case "websites-compare":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Compare favourites
            <small className="font-normal">2 vehicles</small>
          </div>
          <div className="demo-results grid grid-cols-2 gap-[14px]">
            <div>
              <img
                src="/images/stock-0.webp"
                alt=""
                className="w-full rounded-[9px] aspect-[1.88] object-cover mb-[9px]"
              />
              <strong>BMW M4</strong>
              <small>18,420 km</small>
              <b className="block text-[#164c88] text-[1.05rem] mt-[3px]">$85,900</b>
            </div>
            <div>
              <img
                src="/images/stock-3.webp"
                alt=""
                className="w-full rounded-[9px] aspect-[1.88] object-cover mb-[9px]"
              />
              <strong>Honda Civic</strong>
              <small>12,605 km</small>
              <b className="block text-[#164c88] text-[1.05rem] mt-[3px]">$28,400</b>
            </div>
          </div>
          <div className="demo-pair flex items-center text-[#536980] bg-[#f4f7fb] rounded-[9px] gap-[10px] mt-[12px] p-[12px] text-[0.875rem]">
            <span className="flex-1">Coupe · Automatic</span>
            <span className="flex-1">Sedan · Automatic</span>
          </div>
        </>
      );

    case "websites-forms":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Request a test drive
            <small className="font-normal">Step 2 of 2</small>
          </div>
          <DemoCar tag="Selected" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="cal" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="cal" />
              </span>
              <span className="flex-1">Preferred time</span>
              <b className="text-[0.95rem]">Today, 3:30 pm</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="mobile" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="mobile" />
              </span>
              <span className="flex-1">One-time code</span>
              <MiniTag text="Verified" tone="green" />
            </div>
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="tick" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="tick" />
            </span>
            <div>
              <strong className="text-[1rem]">Contact verified</strong>
              <small>Ready to send to the dealership</small>
            </div>
          </div>
        </>
      );

    case "crm-leads":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            New inquiries
            <small className="font-normal">Today</small>
          </div>
          <div className="demo-people">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="grid place-items-center bg-[#e5edfe] text-[#1b57a9] rounded-full w-[42px] h-[42px] text-[0.875rem] font-bold flex-none">
                JT
              </span>
              <div className="flex-1">
                <strong>Jordan T.</strong>
                <small>BMW M4 · Meta</small>
              </div>
              <MiniTag text="Assigned" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="grid place-items-center bg-[#def6ef] text-[#007565] rounded-full w-[42px] h-[42px] text-[0.875rem] font-bold flex-none">
                SR
              </span>
              <div className="flex-1">
                <strong>Sam R.</strong>
                <small>Toyota RAV4 · AutoTrader</small>
              </div>
              <MiniTag text="New" tone="blue" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="grid place-items-center bg-[#ffeee6] text-[#96380b] rounded-full w-[42px] h-[42px] text-[0.875rem] font-bold flex-none">
                TK
              </span>
              <div className="flex-1">
                <strong>Taylor K.</strong>
                <small>Ford F-150 · CarGurus</small>
              </div>
              <MiniTag text="Call due" tone="orange" />
            </div>
          </div>
        </>
      );

    case "crm-assignment":
      return (
        <>
          <div className="demo-people">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="grid place-items-center bg-[#e5edfe] text-[#1b57a9] rounded-full w-[42px] h-[42px] text-[0.875rem] font-bold flex-none">
                JT
              </span>
              <div className="flex-1">
                <strong>Jordan T.</strong>
                <small>Meta · Sales inquiry</small>
              </div>
              <MiniTag text="Assigned" tone="green" />
            </div>
          </div>
          <div className="demo-list">
            {[
              { icon: "people" as const, label: "Salesperson", val: "Alex M." },
              { icon: "sync" as const, label: "Assignment", val: "Automatic" },
              { icon: "car" as const, label: "Vehicle", val: "BMW M4" },
              { icon: "clock" as const, label: "Preferred call", val: "Afternoon" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i={row.icon} className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name={row.icon} />
                </span>
                <span className="flex-1">{row.label}</span>
                <b className="text-[0.95rem]">{row.val}</b>
              </div>
            ))}
          </div>
        </>
      );

    case "crm-activities":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Today’s schedule
            <small className="font-normal">Alex M.</small>
          </div>
          <div className="demo-list">
            {[
              { icon: "chat" as const, label: "Reply to Taylor", val: "11:15 am" },
              { icon: "phone" as const, label: "Call Jordan", val: "1:00 pm" },
              { icon: "car" as const, label: "BMW M4 test drive", val: "3:30 pm" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i={row.icon} className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name={row.icon} />
                </span>
                <span className="flex-1">{row.label}</span>
                <b className="text-[0.95rem]">{row.val}</b>
              </div>
            ))}
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="cal" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="cal" />
            </span>
            <div>
              <strong className="text-[1rem]">Appointment reminder</strong>
              <small>SMS, email and web app</small>
            </div>
          </div>
        </>
      );

    case "deals-worksheet":
      return (
        <>
          <DemoCar tag="Financed" />
          <div className="demo-values grid grid-cols-2 gap-[14px] mb-[12px]">
            <div className="border border-[#d2efe9] rounded-[11px] p-[15px] bg-[#effbf7]">
              <small>F&I gross</small>
              <strong className="text-[1.35rem]">$1,850</strong>
            </div>
            <div className="border border-[#e4e9f1] rounded-[11px] p-[15px] bg-[#f8faff]">
              <small>Total gross</small>
              <strong className="text-[1.35rem]">$4,250</strong>
            </div>
          </div>
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="deals" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="deals" />
              </span>
              <span className="flex-1">Deposit received</span>
              <b className="text-[0.95rem]">$1,000</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="sync" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="sync" />
              </span>
              <span className="flex-1">Dealertrack</span>
              <MiniTag text="Imported" tone="green" />
            </div>
          </div>
        </>
      );

    case "deals-jacket":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Deal jacket
            <small className="font-normal">#D2418</small>
          </div>
          <div className="demo-list">
            {[
              { label: "Bill of sale", tag: "Sales", tone: "blue" as const },
              { label: "Warranty agreement", tag: "F&I", tone: "blue" as const },
              { label: "Get-ready sheet", tag: "Prep", tone: "orange" as const },
              { label: "Acknowledgement", tag: "Delivery", tone: "green" as const },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i="file" className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name="file" />
                </span>
                <span className="flex-1">{row.label}</span>
                <MiniTag text={row.tag} tone={row.tone} />
              </div>
            ))}
          </div>
        </>
      );

    case "deals-delivery":
      return (
        <>
          <DemoCar tag="Verified" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="scan" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="scan" />
              </span>
              <span className="flex-1">VIN scan</span>
              <MiniTag text="Matched" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="image" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="image" />
              </span>
              <span className="flex-1">Odometer</span>
              <b className="text-[0.95rem]">18,420 km</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="car" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="car" />
              </span>
              <span className="flex-1">Exterior photos</span>
              <b className="text-[0.95rem]">4 of 4</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="people" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="people" />
              </span>
              <span className="flex-1">Buyer handover</span>
              <MiniTag text="Recorded" tone="green" />
            </div>
          </div>
        </>
      );

    case "marketing-ads":
      return (
        <>
          <div className="demo-ad grid grid-cols-[48%_1fr] gap-[5%] items-center">
            <img
              src="/images/stock-0.webp"
              alt=""
              className="w-full rounded-[12px] aspect-[1.4] object-cover"
            />
            <div>
              <small>Sponsored · Sample ad</small>
              <strong className="block my-[6px] text-[1.21rem] tracking-[-0.04em]">
                2024 BMW M4
              </strong>
              <span className="text-[0.94rem] text-[#48586c]">Competition · 18,420 km</span>
              <b className="block my-[6px] text-[1.21rem] tracking-[-0.04em] text-[#135cb5]">
                $85,900
              </b>
            </div>
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="sync" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="sync" />
            </span>
            <div>
              <strong className="text-[1rem]">Meta catalogue updated</strong>
              <small>Dynamic inventory ads · Facebook and Instagram</small>
            </div>
          </div>
        </>
      );

    case "marketing-social":
      return (
        <>
          <DemoCar tag="Published" />
          <div className="demo-list">
            {[
              { icon: "image" as const, label: "Facebook Page", tag: "Published", tone: "blue" as const },
              { icon: "image" as const, label: "Instagram", tag: "Published", tone: "blue" as const },
              {
                icon: "site" as const,
                label: "Google Business Profile",
                tag: "Published",
                tone: "blue" as const,
              },
              { icon: "cal" as const, label: "Marketplace", tag: "Scheduled", tone: "orange" as const },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i={row.icon} className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name={row.icon} />
                </span>
                <span className="flex-1">{row.label}</span>
                <MiniTag text={row.tag} tone={row.tone} />
              </div>
            ))}
          </div>
        </>
      );

    case "marketing-feeds":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Inventory exports
            <small className="font-normal">EasySync</small>
          </div>
          <div className="demo-list">
            {["AutoTrader", "CarGurus", "Carpages", "Kijiji"].map((partner) => (
              <div
                key={partner}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i="sync" className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name="sync" />
                </span>
                <span className="flex-1">{partner}</span>
                <MiniTag text="Synced" tone="green" />
              </div>
            ))}
          </div>
        </>
      );

    case "operations-reporting":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Inventory by age
            <small className="font-normal">Sample report</small>
          </div>
          <div className="demo-bars">
            <div className="flex items-center flex-wrap gap-[8px] justify-between py-[10px]">
              <span>1–30 days</span>
              <b>42 vehicles</b>
              <div className="w-full h-[10px] rounded-[10px] bg-[#edf2f7] overflow-hidden">
                <i className="block h-full bg-[#256ed8] rounded-[10px]" style={{ width: "88%" }} />
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-[8px] justify-between py-[10px]">
              <span>31–60 days</span>
              <b>26 vehicles</b>
              <div className="w-full h-[10px] rounded-[10px] bg-[#edf2f7] overflow-hidden">
                <i className="block h-full bg-[#13aa98] rounded-[10px]" style={{ width: "55%" }} />
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-[8px] justify-between py-[10px]">
              <span>61+ days</span>
              <b>12 vehicles</b>
              <div className="w-full h-[10px] rounded-[10px] bg-[#edf2f7] overflow-hidden">
                <i className="block h-full bg-[#ff8061] rounded-[10px]" style={{ width: "25%" }} />
              </div>
            </div>
          </div>
        </>
      );

    case "operations-schedule":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Scheduled reports
          </div>
          <div className="demo-list">
            {[
              { icon: "car" as const, label: "Inventory", val: "Daily · CSV" },
              { icon: "people" as const, label: "Lead sources", val: "Daily · PDF" },
              { icon: "deals" as const, label: "Delivered deals", val: "Weekly · CSV" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i={row.icon} className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name={row.icon} />
                </span>
                <span className="flex-1">{row.label}</span>
                <b className="text-[0.95rem]">{row.val}</b>
              </div>
            ))}
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="clock" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="clock" />
            </span>
            <div>
              <strong className="text-[1rem]">Next report · 8:00 am</strong>
              <small>Inventory by age</small>
            </div>
          </div>
        </>
      );

    case "operations-tasks":
      return (
        <>
          <DemoCar tag="In prep" />
          <div className="demo-list">
            {[
              { icon: "tick" as const, label: "Vehicle inspection", tag: "Complete", tone: "green" as const },
              { icon: "image" as const, label: "Vehicle photos", tag: "Complete", tone: "green" as const },
              { icon: "file" as const, label: "Get-ready sheet", tag: "Assigned", tone: "blue" as const },
              { icon: "cal" as const, label: "Confirm delivery", tag: "Due today", tone: "orange" as const },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]"
              >
                <span data-i={row.icon} className="text-[#657e99] text-[0.93rem] inline-flex">
                  <Icon name={row.icon} />
                </span>
                <span className="flex-1">{row.label}</span>
                <MiniTag text={row.tag} tone={row.tone} />
              </div>
            ))}
          </div>
        </>
      );

    case "reviews-inbox":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Review inbox
            <small className="font-normal">Google + Facebook</small>
          </div>
          <div className="demo-feedback">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="network Google grid place-items-center flex-none w-[34px] h-[34px] bg-white border border-[#e1e7ef] rounded-full text-[1.1rem] leading-none font-bold text-[#215fc6]">
                G
              </span>
              <div className="flex-1">
                <b>Vehicle delivery</b>
                <small>Google · New</small>
              </div>
              <span
                className="rating inline-block whitespace-nowrap text-[#d78402] text-[1.04rem] tracking-[0.065em] leading-[1.2]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★<i className="not-italic text-[#d3dae4]"></i>
              </span>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="network Facebook grid place-items-center flex-none w-[34px] h-[34px] bg-[#1965d8] text-white font-[Arial,sans-serif] border-none rounded-full lowercase text-[1.45rem] leading-none font-bold">
                F
              </span>
              <div className="flex-1">
                <b>Sales visit</b>
                <small>Facebook · Replied</small>
              </div>
              <MiniTag text="Recommends" tone="blue" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="network Google grid place-items-center flex-none w-[34px] h-[34px] bg-white border border-[#e1e7ef] rounded-full text-[1.1rem] leading-none font-bold text-[#215fc6]">
                G
              </span>
              <div className="flex-1">
                <b>Test drive</b>
                <small>Google · Replied</small>
              </div>
              <span
                className="rating inline-block whitespace-nowrap text-[#d78402] text-[1.04rem] tracking-[0.065em] leading-[1.2]"
                aria-label="3 out of 5 stars"
              >
                ★★★<i className="not-italic text-[#d3dae4]">★★</i>
              </span>
            </div>
          </div>
        </>
      );

    case "reviews-request":
      return <ReviewsRequestScene />;

    case "reviews-widget":
      return (
        <>
          <div className="demo-heading flex items-center text-[1.15rem] tracking-[-0.04em] font-bold justify-between gap-[8px] mb-[12px]">
            Website widget
            <small className="font-normal">Featured reviews</small>
          </div>
          <div className="demo-feedback">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="network Google grid place-items-center flex-none w-[34px] h-[34px] bg-white border border-[#e1e7ef] rounded-full text-[1.1rem] leading-none font-bold text-[#215fc6]">
                G
              </span>
              <b className="flex-1">Vehicle delivery</b>
              <span
                className="rating inline-block whitespace-nowrap text-[#d78402] text-[1.04rem] tracking-[0.065em] leading-[1.2]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★<i className="not-italic text-[#d3dae4]"></i>
              </span>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[15px]">
              <span className="network Google grid place-items-center flex-none w-[34px] h-[34px] bg-white border border-[#e1e7ef] rounded-full text-[1.1rem] leading-none font-bold text-[#215fc6]">
                G
              </span>
              <b className="flex-1">Trade-in</b>
              <span
                className="rating inline-block whitespace-nowrap text-[#d78402] text-[1.04rem] tracking-[0.065em] leading-[1.2]"
                aria-label="4 out of 5 stars"
              >
                ★★★★<i className="not-italic text-[#d3dae4]">★</i>
              </span>
            </div>
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="filter" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="filter" />
            </span>
            <div>
              <strong className="text-[1rem]">Website display · 4 stars and up</strong>
              <small>All ratings remain in the review inbox.</small>
            </div>
          </div>
        </>
      );

    case "mobile-inspection":
      return (
        <>
          <DemoCar tag="In progress" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="tick" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="tick" />
              </span>
              <span className="flex-1">Exterior lights</span>
              <MiniTag text="Pass" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="tick" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="tick" />
              </span>
              <span className="flex-1">Seat belts</span>
              <MiniTag text="Pass" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="image" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="image" />
              </span>
              <span className="flex-1">Windshield</span>
              <MiniTag text="Fail" tone="orange" />
            </div>
          </div>
          <div className="demo-note flex items-center gap-[13px] mt-[14px] bg-[#edf5ff] rounded-[11px] py-[15px] px-[18px]">
            <span data-i="chat" className="text-[#1c62be] text-[1.23rem] inline-flex">
              <Icon name="chat" />
            </span>
            <div>
              <strong className="text-[1rem]">Chip near the edge</strong>
              <small>1 photo attached · Stock #Z2418</small>
            </div>
          </div>
        </>
      );

    case "mobile-drive":
      return (
        <>
          <DemoCar tag="Returned" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="people" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="people" />
              </span>
              <span className="flex-1">Driver</span>
              <b className="text-[0.95rem]">Jordan T.</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="pin" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="pin" />
              </span>
              <span className="flex-1">Location</span>
              <b className="text-[0.95rem]">Brampton, ON</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="image" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="image" />
              </span>
              <span className="flex-1">Before and after</span>
              <MiniTag text="Saved" tone="blue" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="tick" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="tick" />
              </span>
              <span className="flex-1">Acceptance</span>
              <MiniTag text="Recorded" tone="green" />
            </div>
          </div>
        </>
      );

    case "mobile-delivery":
      return (
        <>
          <DemoCar tag="Delivered" />
          <div className="demo-list">
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="scan" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="scan" />
              </span>
              <span className="flex-1">VIN</span>
              <MiniTag text="Matched" tone="green" />
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="image" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="image" />
              </span>
              <span className="flex-1">Odometer</span>
              <b className="text-[0.95rem]">18,420 km</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="image" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="image" />
              </span>
              <span className="flex-1">Exterior</span>
              <b className="text-[0.95rem]">4 photos</b>
            </div>
            <div className="flex items-center border-t border-[#e5ebf2] gap-[12px] min-h-[48px] py-[9px]">
              <span data-i="people" className="text-[#657e99] text-[0.93rem] inline-flex">
                <Icon name="people" />
              </span>
              <span className="flex-1">Buyer photo</span>
              <MiniTag text="Saved" tone="blue" />
            </div>
          </div>
        </>
      );
  }
}
