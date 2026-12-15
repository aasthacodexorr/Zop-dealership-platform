import type { FaqItem, HeroPin, ReviewItem } from "@/types";
import { SAMPLE_CARS } from "@/constants/site";

export const HERO_PINS: HeroPin[] = [
  {
    id: 0,
    icon: "scan",
    title: "VIN decoded",
    subtitle: SAMPLE_CARS[0],
    ariaLabel: "Show inventory example",
  },
  {
    id: 1,
    icon: "file",
    title: "CARFAX report",
    subtitle: "Added to vehicle",
    ariaLabel: "Show vehicle history example",
  },
  {
    id: 2,
    icon: "cal",
    title: "Test drive booked",
    subtitle: "Today at 3:30 pm",
    ariaLabel: "Show test drive example",
  },
];

export const EXAMPLE_RATINGS: ReviewItem[] = [
  { source: "Google", rating: 5, topic: "Vehicle delivery" },
  { source: "Facebook", rating: 0, topic: "Sales visit", status: "Recommends" },
  { source: "Google", rating: 3, topic: "Test drive" },
  { source: "Google", rating: 4, topic: "Trade-in" },
];

export const INTEGRATIONS_FAQ: FaqItem[] = [
  {
    question: "Dealertrack and ZOP Flow",
    answer:
      "Send a deal to Dealertrack and pull it back into ZOP. You can also bring in a worksheet using ZOP Flow or import a saved Dealertrack PDF.",
  },
  {
    question: "Warranty providers",
    answer:
      "Open the supported provider portal and use ZOP Flow to fill in the deal details. Choose from Lubrico, Global, GVC, Sym-Tech and Lions.",
  },
  {
    question: "CARFAX Canada",
    answer:
      "Pull a vehicle history report and view live wholesale and retail market values from the inventory record. Choose whether to share the report on your website.",
  },
  {
    question: "Inventory marketplaces",
    answer:
      "Use EasySync to send listings to AutoTrader, CarGurus, Kijiji, Ontario Cars and Carpages. Schedule your Facebook Marketplace posts from ZOP.",
  },
  {
    question: "Meta and Google",
    answer:
      "Sync your inventory catalogue for dynamic Meta Ads. Post vehicles on Facebook, Instagram and Google Business Profile, then manage Google and Facebook reviews in ZOP.",
  },
];

export const DEALER_FAQ: FaqItem[] = [
  {
    question: "Can ZOP replace my DMS and CRM?",
    answer:
      "ZOP includes inventory, customer and deal management. Start with an inquiry, schedule a test drive and turn the lead into a deal. Bring a list of your current tools to the demo so the team can walk through your specific requirements.",
  },
  {
    question: "Can I move my existing website and inventory?",
    answer:
      "Yes. The ZOP team can help migrate your website, inventory and leads. Timing depends on your current provider, the number of vehicles and the data you need to move.",
  },
  {
    question: "Can we manage more than one location?",
    answer:
      "Yes. ZOP supports multi-location inventory management so you can oversee vehicles across stores from a central view.",
  },
  {
    question: "What can my team do from a phone?",
    answer:
      "Use the full web app feature set on iOS or Android. Scan VINs, manage leads, document inspections and capture test drive and delivery acknowledgements on your phone.",
  },
  {
    question: "How much does ZOP cost?",
    answer:
      "Your quote depends on the products and services you select. Request a demo to review your store’s needs, included tools and any third-party fees.",
    hasDemoLink: true,
  },
];
