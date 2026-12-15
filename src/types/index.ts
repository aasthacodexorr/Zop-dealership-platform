export type IconName =
  | "pause"
  | "print"
  | "keys"
  | "checklist"
  | "star"
  | "mobile"
  | "chat"
  | "qr"
  | "image"
  | "spark"
  | "filter"
  | "sync"
  | "pin"
  | "happy"
  | "sad"
  | "zoom"
  | "down"
  | "menu"
  | "x"
  | "phone"
  | "play"
  | "search"
  | "car"
  | "site"
  | "people"
  | "deals"
  | "meg"
  | "chart"
  | "file"
  | "scan"
  | "cal"
  | "tick"
  | "folder"
  | "clock";

export type ProductId =
  | "inventory"
  | "websites"
  | "crm"
  | "deals"
  | "marketing"
  | "operations"
  | "reviews"
  | "mobile-app";

export interface ProductFeature {
  name: string;
  description: string;
  icon: IconName;
  keywords?: string;
}

export interface ProductGroup {
  name: string;
  features: ProductFeature[];
}

export interface Product {
  id: ProductId;
  name: string;
  icon: IconName;
  subtitle: string;
  title: string;
  bullets: string[];
  groups: ProductGroup[];
  features: ProductFeature[];
}

export interface TourStep {
  productIndex: number;
  title: string;
  description: string;
}

export interface JourneyRecord {
  label: string;
  value: string;
}

export interface JourneyLink {
  href: string;
  icon: IconName;
  label: string;
}

export interface JourneyStage {
  id: string;
  tabLabel: string;
  date: string;
  icon: IconName;
  status: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  records: JourneyRecord[];
  links: JourneyLink[];
}

export interface HeroPin {
  id: number;
  icon: IconName;
  title: string;
  subtitle: string;
  ariaLabel: string;
}

export interface ReviewItem {
  source: "Google" | "Facebook";
  rating: number;
  topic: string;
  status?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  hasDemoLink?: boolean;
}

export interface WalkthroughStep {
  title: string;
  description: string;
  snapshotTitle: string;
  records: JourneyRecord[];
}

export interface DemoScene {
  label: string;
  ariaLabel: string;
  kind:
    | "inventory-valuation"
    | "inventory-purchase"
    | "inventory-expenses"
    | "websites-search"
    | "websites-compare"
    | "websites-forms"
    | "crm-leads"
    | "crm-assignment"
    | "crm-activities"
    | "deals-worksheet"
    | "deals-jacket"
    | "deals-delivery"
    | "marketing-ads"
    | "marketing-social"
    | "marketing-feeds"
    | "operations-reporting"
    | "operations-schedule"
    | "operations-tasks"
    | "reviews-inbox"
    | "reviews-request"
    | "reviews-widget"
    | "mobile-inspection"
    | "mobile-drive"
    | "mobile-delivery";
}

export interface ModuleFlowSection {
  ariaLabelledBy?: string;
  label: string;
  title: string;
  description: string;
  moreLink?: {
    href: string;
    label: string;
  };
  items: {
    icon: IconName;
    text: string;
  }[];
  isReviewSummary?: boolean;
}

export interface ModulePageConfig {
  id: ProductId;
  pageClass: string;
  metaTitle: string;
  metaDescription: string;
  heroLabel: string;
  heroIcon: IconName;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroDescription: string;
  showStoreButtons?: boolean;
  demoTitle: string;
  demoScenes: DemoScene[];
  walkthroughLabel: string;
  walkthroughHeading: string;
  walkthroughSteps: WalkthroughStep[];
  flow?: ModuleFlowSection;
  toolsHeading: string;
  tourIndex: number;
  nextModule: {
    href: string;
    icon: IconName;
    label: string;
  };
  endLabel: string;
  endHeading: string;
  endDescription: string;
}
