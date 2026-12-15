import type { JourneyRecord, JourneyStage } from "@/types";

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "purchase",
    tabLabel: "Purchase",
    date: "Sep 3",
    icon: "car",
    status: "Purchased",
    title: "Bring the purchase into ZOP.",
    description:
      "Import the auction purchase, match the VIN to the invoice and update the purchase details. Save the original paperwork with stock #Z2418.",
    metricLabel: "Purchase price",
    metricValue: "$79,500",
    records: [
      { label: "Auction invoice", value: "Attached" },
      { label: "VIN", value: "Matched" },
      { label: "Purchase price", value: "$79,500" },
    ],
    links: [{ href: "/inventory", icon: "car", label: "Inventory" }],
  },
  {
    id: "ownership",
    tabLabel: "Ownership",
    date: "Sep 4–6",
    icon: "folder",
    status: "Title transferred",
    title: "Track payment and title.",
    description:
      "Attach proof of payment. Record the date the title arrives and the date it transfers, then file the supporting documents with the car.",
    metricLabel: "Payment",
    metricValue: "Verified",
    records: [
      { label: "Paid · Sep 4", value: "Receipt attached" },
      { label: "Title received · Sep 5", value: "Copy filed" },
      { label: "Title transferred · Sep 6", value: "Proof attached" },
    ],
    links: [{ href: "/inventory", icon: "car", label: "Inventory" }],
  },
  {
    id: "prep",
    tabLabel: "Inspection",
    date: "Sep 7",
    icon: "checklist",
    status: "Inspected",
    title: "Check the car and its history.",
    description:
      "Pull CARFAX, check for liens and update disclosures. Complete the digital vehicle inspection (DVI) and track the repair and detailing receipts.",
    metricLabel: "Vehicle cost",
    metricValue: "$80,000",
    records: [
      { label: "CARFAX and lien check", value: "Reviewed" },
      { label: "DVI and detailing", value: "$295" },
      { label: "Windshield repair", value: "$205" },
      { label: "Total expenses", value: "$500" },
    ],
    links: [
      { href: "/inventory", icon: "car", label: "Inventory" },
      { href: "/mobile-app", icon: "mobile", label: "Mobile app" },
    ],
  },
  {
    id: "listing",
    tabLabel: "Advertising",
    date: "Sep 8",
    icon: "meg",
    status: "Advertised",
    title: "Put the BMW on the market.",
    description:
      "Photograph the vehicle, set the asking price and publish the listing on the dealer website. Send it to AutoTrader, CarGurus and Meta.",
    metricLabel: "Asking price",
    metricValue: "$85,900",
    records: [
      { label: "Vehicle photos", value: "Uploaded" },
      { label: "Dealer website", value: "Live" },
      { label: "Listing partners", value: "Synced" },
      { label: "Meta catalogue", value: "Updated" },
    ],
    links: [
      { href: "/websites", icon: "site", label: "Websites" },
      { href: "/marketing", icon: "meg", label: "Marketing" },
    ],
  },
  {
    id: "drive",
    tabLabel: "Test drive",
    date: "Sep 11",
    icon: "cal",
    status: "Test drive complete",
    title: "Turn an inquiry into a visit.",
    description:
      "Jordan asks about the BMW through a Meta ad. Alex books the appointment, scans Jordan’s ID and records the completed test drive in the mobile app.",
    metricLabel: "Appointment",
    metricValue: "3:30 pm",
    records: [
      { label: "Lead source", value: "Meta" },
      { label: "Appointment", value: "3:30 pm" },
      { label: "Before and after photos", value: "Saved" },
      { label: "Driver acceptance", value: "Recorded" },
    ],
    links: [
      { href: "/crm", icon: "people", label: "CRM" },
      { href: "/mobile-app", icon: "mobile", label: "Mobile app" },
    ],
  },
  {
    id: "finance",
    tabLabel: "Deal & F&I",
    date: "Sep 12",
    icon: "deals",
    status: "Sold",
    title: "Close the deal.",
    description:
      "Create the quote and pull the approved deal from Dealertrack. Use ZOP Flow to fill in the warranty form. Store the signed bill of sale and warranty in the deal jacket.",
    metricLabel: "Selling price",
    metricValue: "$82,400",
    records: [
      { label: "Selling price", value: "$82,400" },
      { label: "Financing", value: "Approved" },
      { label: "Warranty sold", value: "Lubrico" },
      { label: "Signed paperwork", value: "Filed" },
    ],
    links: [{ href: "/deals", icon: "deals", label: "Deals & F&I" }],
  },
  {
    id: "delivery",
    tabLabel: "Delivery",
    date: "Sep 14",
    icon: "keys",
    status: "Delivered",
    title: "Hand over the keys.",
    description:
      "Alex opens the delivery link, scans the VIN and photographs the odometer, all four sides and the handover with Jordan’s permission. Jordan confirms delivery and gets a review request.",
    metricLabel: "Delivery",
    metricValue: "Verified",
    records: [
      { label: "VIN and odometer", value: "Verified" },
      { label: "Exterior photos", value: "4 of 4" },
      { label: "Customer photo", value: "Saved" },
      { label: "Buyer acknowledgement", value: "Saved" },
    ],
    links: [
      { href: "/mobile-app", icon: "mobile", label: "Mobile app" },
      { href: "/reviews", icon: "star", label: "Reviews" },
    ],
  },
  {
    id: "gross",
    tabLabel: "Commissions",
    date: "Sep 15",
    icon: "chart",
    status: "Deal complete",
    title: "Review gross and commissions.",
    description:
      "Compare the selling price with the full vehicle cost. Add back-end F&I gross to see the total, then record the salesperson’s commission separately.",
    metricLabel: "Total gross",
    metricValue: "$4,250",
    records: [
      { label: "Front-end gross", value: "$2,400" },
      { label: "Back-end gross", value: "$1,850" },
      { label: "Total gross", value: "$4,250" },
      { label: "Sales commission", value: "$600" },
    ],
    links: [
      { href: "/deals", icon: "deals", label: "Deals & F&I" },
      { href: "/operations", icon: "chart", label: "Operations" },
    ],
  },
];

export const DEAL_SUMMARY_RECORDS: JourneyRecord[] = [
  { label: "Purchase price", value: "$79,500" },
  { label: "Inspection, repair and detailing", value: "$500" },
  { label: "Total vehicle cost", value: "$80,000" },
  { label: "Selling price", value: "$82,400" },
  { label: "Front-end gross", value: "$2,400" },
  { label: "Back-end gross", value: "$1,850" },
  { label: "Total gross", value: "$4,250" },
  { label: "Sales commission", value: "$600" },
];
