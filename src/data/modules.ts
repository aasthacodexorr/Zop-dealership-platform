import type { ModulePageConfig, ProductId } from "@/types";

export const MODULES_CONFIG: Record<ProductId, ModulePageConfig> = {
  inventory: {
    id: "inventory",
    pageClass: "module-page inventory-page",
    metaTitle: "Vehicle inventory management for Canadian dealers | ZOP Dealer",
    metaDescription:
      "Track purchases, title documents and expenses by vehicle. Check live CARFAX wholesale and retail values before setting your price.",
    heroLabel: "ZOP Inventory",
    heroIcon: "car",
    heroTitleLine1: "From auction",
    heroTitleAccent: "to the lot.",
    heroDescription:
      "Track purchases, title documents and expenses by vehicle. Check live CARFAX wholesale and retail values before setting your price.",
    demoTitle: "Vehicle details",
    demoScenes: [
      { label: "Valuation", ariaLabel: "Valuation example", kind: "inventory-valuation" },
      { label: "Purchase", ariaLabel: "Purchase example", kind: "inventory-purchase" },
      { label: "Expenses", ariaLabel: "Expenses example", kind: "inventory-expenses" },
    ],
    walkthroughLabel: "Inventory in action",
    walkthroughHeading: "What goes into getting one car ready?",
    walkthroughSteps: [
      {
        title: "Record the purchase",
        description:
          "Import the auction purchase or scan the VIN on arrival. Check the decoded vehicle details before adding photos and pricing.",
        snapshotTitle: "Purchase record",
        records: [
          { label: "Source", value: "Auction" },
          { label: "VIN", value: "Decoded" },
          { label: "Odometer", value: "18,420 km" },
        ],
      },
      {
        title: "Capture the costs",
        description:
          "A detailing invoice arrives after the car does. Capture the receipt with AI, check the amount and assign it to the right stock number.",
        snapshotTitle: "Vehicle expenses",
        records: [
          { label: "Inspection and detailing", value: "$295.00" },
          { label: "Windshield repair", value: "$205.00" },
          { label: "Total before tax", value: "$500.00" },
        ],
      },
      {
        title: "Prepare the listing",
        description:
          "Check CARFAX history and market values. Add photo overlays, generate a description with AI and print a QR window sticker for the lot.",
        snapshotTitle: "Listing review",
        records: [
          { label: "CARFAX report", value: "Attached" },
          { label: "Inspection", value: "Complete" },
          { label: "Photo gallery", value: "Ready" },
        ],
      },
    ],
    toolsHeading: "Inventory tools",
    tourIndex: 0,
    nextModule: { href: "/websites", icon: "site", label: "Explore Websites" },
    endLabel: "Book a demo",
    endHeading: "See how a vehicle gets listed.",
    endDescription: "Follow a purchase from the auction record to a live listing.",
  },

  websites: {
    id: "websites",
    pageClass: "module-page websites-page",
    metaTitle: "Dealership websites and digital retailing | ZOP Dealer",
    metaDescription:
      "Give shoppers a fast, mobile-first website where they can filter inventory, compare favourites and start a credit application.",
    heroLabel: "ZOP Websites",
    heroIcon: "site",
    heroTitleLine1: "From search",
    heroTitleAccent: "to showroom.",
    heroDescription:
      "Give shoppers a fast, mobile-first website where they can filter inventory, compare favourites and start a credit application.",
    demoTitle: "Find a vehicle",
    demoScenes: [
      { label: "Search", ariaLabel: "Search example", kind: "websites-search" },
      { label: "Compare", ariaLabel: "Compare example", kind: "websites-compare" },
      { label: "Forms", ariaLabel: "Forms example", kind: "websites-forms" },
    ],
    walkthroughLabel: "Websites in action",
    walkthroughHeading: "How does a shopper become a lead?",
    walkthroughSteps: [
      {
        title: "Find the right car",
        description:
          "A shopper on their phone searches your inventory, compares vehicles and opens the BMW listing to check its history.",
        snapshotTitle: "Vehicle listing",
        records: [
          { label: "Mileage", value: "18,420 km" },
          { label: "Vehicle history", value: "CARFAX" },
          { label: "Location", value: "Brampton" },
        ],
      },
      {
        title: "Explore the numbers",
        description:
          "The shopper can estimate payments, tell you about a trade-in or start an online credit application before visiting the store.",
        snapshotTitle: "Digital retail options",
        records: [
          { label: "Payments", value: "Estimate" },
          { label: "Trade-in", value: "Get a value" },
          { label: "Financing", value: "Apply online" },
        ],
      },
      {
        title: "Request a test drive",
        description:
          "The shopper chooses a time and shares their contact details. Your team can follow up about the exact car they picked.",
        snapshotTitle: "Test drive request",
        records: [
          { label: "Shopper", value: "Jordan T." },
          { label: "Preferred time", value: "Today, 3:30 pm" },
          { label: "Status", value: "Awaiting confirmation" },
        ],
      },
    ],
    toolsHeading: "Website features",
    tourIndex: 1,
    nextModule: { href: "/marketing", icon: "meg", label: "Explore Marketing" },
    endLabel: "Book a demo",
    endHeading: "See the buyer’s side of ZOP.",
    endDescription: "Walk through your dealership’s website from a shopper’s phone.",
  },

  crm: {
    id: "crm",
    pageClass: "module-page crm-page",
    metaTitle: "Automotive CRM, appointments and digital test drives | ZOP Dealer",
    metaDescription:
      "Bring leads from your website, Meta and listing partners into ZOP. Assign them automatically and see who’s responsible for the next call.",
    heroLabel: "ZOP CRM",
    heroIcon: "people",
    heroTitleLine1: "Know who to",
    heroTitleAccent: "call next.",
    heroDescription:
      "Bring leads from your website, Meta and listing partners into ZOP. Assign them automatically and see who’s responsible for the next call.",
    demoTitle: "Sales activity",
    demoScenes: [
      { label: "Leads", ariaLabel: "Leads example", kind: "crm-leads" },
      { label: "Assignment", ariaLabel: "Assignment example", kind: "crm-assignment" },
      { label: "Activities", ariaLabel: "Activities example", kind: "crm-activities" },
    ],
    walkthroughLabel: "CRM in action",
    walkthroughHeading: "What happens after an inquiry?",
    walkthroughSteps: [
      {
        title: "Give the lead an owner",
        description:
          "A Meta inquiry comes in about a BMW. Assign it to a salesperson, check the lead source and add a note about the buyer’s trade-in.",
        snapshotTitle: "Lead details",
        records: [
          { label: "Lead", value: "Jordan T." },
          { label: "Source", value: "Meta" },
          { label: "Assigned to", value: "Alex M." },
        ],
      },
      {
        title: "Confirm the appointment",
        description:
          "Use Smart Views to find leads due for follow-up. Schedule the visit, then send a reminder by text or email.",
        snapshotTitle: "Showroom visit",
        records: [
          { label: "Appointment", value: "Today, 3:30 pm" },
          { label: "Reminder", value: "Text message" },
          { label: "Status", value: "Confirmed" },
        ],
      },
      {
        title: "Start a digital test drive",
        description:
          "Scan the customer’s ID at the showroom and generate the test drive documents. When the buyer is ready, convert the lead to a deal.",
        snapshotTitle: "Test drive",
        records: [
          { label: "Driver", value: "Jordan T." },
          { label: "Documents", value: "Prepared" },
          { label: "Next step", value: "Create deal" },
        ],
      },
    ],
    toolsHeading: "CRM tools",
    tourIndex: 2,
    nextModule: { href: "/deals", icon: "deals", label: "Explore Deals & F&I" },
    endLabel: "Book a demo",
    endHeading: "Walk through a lead with us.",
    endDescription: "See how salespeople can follow up from the desk or the lot.",
  },

  deals: {
    id: "deals",
    pageClass: "module-page deals-page",
    metaTitle: "Automotive desking, Dealertrack and warranty integrations | ZOP Dealer",
    metaDescription:
      "Compare payment options, move deals between ZOP and Dealertrack, and prepare warranty paperwork with ZOP Flow.",
    heroLabel: "ZOP Deals & F&I",
    heroIcon: "deals",
    heroTitleLine1: "From quote",
    heroTitleAccent: "to contract.",
    heroDescription:
      "Compare payment options, move deals between ZOP and Dealertrack, and prepare warranty paperwork with ZOP Flow.",
    demoTitle: "Deal #D2418",
    demoScenes: [
      { label: "Worksheet", ariaLabel: "Worksheet example", kind: "deals-worksheet" },
      { label: "Deal jacket", ariaLabel: "Deal jacket example", kind: "deals-jacket" },
      { label: "Delivery", ariaLabel: "Delivery example", kind: "deals-delivery" },
    ],
    walkthroughLabel: "Deals & F&I in action",
    walkthroughHeading: "Three ways to work with Dealertrack.",
    walkthroughSteps: [
      {
        title: "Two-way integration",
        description:
          "Send the deal from ZOP to Dealertrack. If the terms change in Dealertrack, bring the updated deal back into ZOP.",
        snapshotTitle: "Two-way transfer",
        records: [
          { label: "Starting point", value: "ZOP deal" },
          { label: "Send to", value: "Dealertrack" },
          { label: "Return to", value: "ZOP" },
        ],
      },
      {
        title: "ZOP Flow",
        description:
          "Working in the browser? Bring the Dealertrack worksheet into ZOP with ZOP Flow. You can also use Flow to fill supported warranty forms.",
        snapshotTitle: "Browser workflow",
        records: [
          { label: "Source", value: "Dealertrack worksheet" },
          { label: "Tool", value: "ZOP Flow" },
          { label: "Destination", value: "ZOP deal" },
        ],
      },
      {
        title: "PDF import",
        description:
          "If you already have a saved Dealertrack worksheet, import the PDF into ZOP and review the deal details before preparing the paperwork.",
        snapshotTitle: "Document import",
        records: [
          { label: "File", value: "Worksheet.pdf" },
          { label: "Source", value: "Dealertrack" },
          { label: "Next step", value: "Review in ZOP" },
        ],
      },
    ],
    flow: {
      ariaLabelledBy: "warranty",
      label: "ZOP Flow",
      title: "Warranty forms in the browser.",
      description:
        "Open a supported provider’s portal. Use ZOP Flow to fill the form with the details from the deal, then review it before submitting.",
      items: [
        { icon: "tick", text: "Lubrico" },
        { icon: "tick", text: "Global" },
        { icon: "tick", text: "GVC" },
        { icon: "tick", text: "Sym-Tech" },
        { icon: "tick", text: "Lions" },
      ],
    },
    toolsHeading: "Deals and finance tools",
    tourIndex: 3,
    nextModule: { href: "/mobile-app", icon: "mobile", label: "Explore Mobile app" },
    endLabel: "Book a demo",
    endHeading: "See how ZOP handles financing.",
    endDescription: "Walk through a sample quote, a Dealertrack transfer and a warranty form.",
  },

  marketing: {
    id: "marketing",
    pageClass: "module-page marketing-page",
    metaTitle: "Vehicle syndication, Facebook Marketplace and Meta Ads | ZOP Dealer",
    metaDescription:
      "Publish inventory to listing sites and social pages, automate Facebook Marketplace posts and keep your Meta ad catalogue current.",
    heroLabel: "ZOP Marketing",
    heroIcon: "meg",
    heroTitleLine1: "One listing.",
    heroTitleAccent: "More reach.",
    heroDescription:
      "Publish inventory to listing sites and social pages, automate Facebook Marketplace posts and keep your Meta ad catalogue current.",
    demoTitle: "Inventory marketing",
    demoScenes: [
      { label: "Meta Ads", ariaLabel: "Meta Ads example", kind: "marketing-ads" },
      { label: "Social posts", ariaLabel: "Social posts example", kind: "marketing-social" },
      { label: "Feeds", ariaLabel: "Feeds example", kind: "marketing-feeds" },
    ],
    walkthroughLabel: "Marketing in action",
    walkthroughHeading: "Where can a listing go?",
    walkthroughSteps: [
      {
        title: "Listing marketplaces",
        description:
          "Use EasySync to send inventory to the listing partners you work with. Keep photos, pricing and vehicle details in ZOP.",
        snapshotTitle: "Inventory feeds",
        records: [
          { label: "AutoTrader", value: "Selected" },
          { label: "CarGurus", value: "Selected" },
          { label: "Kijiji", value: "Selected" },
        ],
      },
      {
        title: "Facebook Marketplace",
        description:
          "Schedule a vehicle listing with branded photos. When someone asks about the car, follow up in Messenger or InstaChat.",
        snapshotTitle: "Marketplace listing",
        records: [
          { label: "Photos", value: "Dealer branding" },
          { label: "Publish time", value: "Tomorrow, 9 am" },
          { label: "Replies", value: "Messenger" },
        ],
      },
      {
        title: "Meta Ads",
        description:
          "Connect your vehicle feed to Meta Ads for Facebook and Instagram. Give the sales team the vehicle context behind each new inquiry.",
        snapshotTitle: "Inventory campaign",
        records: [
          { label: "Source", value: "ZOP inventory" },
          { label: "Placements", value: "Facebook, Instagram" },
          { label: "Inquiry", value: "BMW M4" },
        ],
      },
    ],
    toolsHeading: "Marketing tools",
    tourIndex: 4,
    nextModule: { href: "/crm", icon: "people", label: "Explore CRM" },
    endLabel: "Book a demo",
    endHeading: "See where your inventory can go.",
    endDescription: "Review listing partners, Marketplace and Meta Ads with the ZOP team.",
  },

  operations: {
    id: "operations",
    pageClass: "module-page operations-page",
    metaTitle: "Dealership workflows, digital deal jackets and reports | ZOP Dealer",
    metaDescription:
      "Build workflows for the team, organize deal documents and schedule custom reports as PDFs or CSV files.",
    heroLabel: "ZOP Operations",
    heroIcon: "chart",
    heroTitleLine1: "Keep every",
    heroTitleAccent: "handoff clear.",
    heroDescription:
      "Build workflows for the team, organize deal documents and schedule custom reports as PDFs or CSV files.",
    demoTitle: "Operations",
    demoScenes: [
      { label: "Reporting", ariaLabel: "Reporting example", kind: "operations-reporting" },
      { label: "Schedule", ariaLabel: "Schedule example", kind: "operations-schedule" },
      { label: "Tasks", ariaLabel: "Tasks example", kind: "operations-tasks" },
    ],
    walkthroughLabel: "Operations in action",
    walkthroughHeading: "Is this deal ready for delivery?",
    walkthroughSteps: [
      {
        title: "Check the deal jacket",
        description:
          "Store each document with the deal. Tag the bill of sale, warranty agreement and delivery record so the next person can find them.",
        snapshotTitle: "Deal jacket",
        records: [
          { label: "Bill of sale", value: "Sales" },
          { label: "Warranty agreement", value: "F&I" },
          { label: "Vehicle handover", value: "Delivery" },
        ],
      },
      {
        title: "Verify the handover",
        description:
          "Open the delivery link to scan the VIN. Add odometer, vehicle and customer handover photos, then capture the buyer’s acknowledgement.",
        snapshotTitle: "Delivery verification",
        records: [
          { label: "Buyer", value: "Jordan T." },
          { label: "Vehicle", value: "Verified" },
          { label: "Acknowledgement", value: "Received" },
        ],
      },
      {
        title: "Review the week",
        description:
          "Schedule reports for inventory, lead activity and sales. Managers can review deliveries and see which deals still need attention.",
        snapshotTitle: "Report schedule",
        records: [
          { label: "Inventory", value: "Daily" },
          { label: "Lead activity", value: "Daily" },
          { label: "Sales", value: "Mondays" },
        ],
      },
    ],
    toolsHeading: "Operations tools",
    tourIndex: 5,
    nextModule: { href: "/reviews", icon: "star", label: "Explore Reviews" },
    endLabel: "Book a demo",
    endHeading: "Review a delivery with us.",
    endDescription: "See how to find the paperwork and record a customer’s acknowledgement.",
  },

  reviews: {
    id: "reviews",
    pageClass: "module-page reviews-page",
    metaTitle: "Manage Google and Facebook reviews for dealerships | ZOP Dealer",
    metaDescription:
      "Bring Google and Facebook reviews into ZOP, reply to customers and choose which reviews to feature on your dealership website.",
    heroLabel: "ZOP Reviews",
    heroIcon: "star",
    heroTitleLine1: "One inbox for",
    heroTitleAccent: "every review.",
    heroDescription:
      "Bring Google and Facebook reviews into ZOP, reply to customers and choose which reviews to feature on your dealership website.",
    demoTitle: "Reviews",
    demoScenes: [
      { label: "Inbox", ariaLabel: "Inbox example", kind: "reviews-inbox" },
      { label: "Request", ariaLabel: "Request example", kind: "reviews-request" },
      { label: "Widget", ariaLabel: "Widget example", kind: "reviews-widget" },
    ],
    walkthroughLabel: "Reviews in action",
    walkthroughHeading: "What happens after the keys change hands?",
    walkthroughSteps: [
      {
        title: "Send a review request",
        description:
          "Start from the delivered deal. ZOP sends a review invitation to the customer by SMS and email.",
        snapshotTitle: "Review invitation",
        records: [
          { label: "Recipient", value: "Jordan T." },
          { label: "Delivery", value: "Confirmed" },
          { label: "Channels", value: "SMS and email" },
        ],
      },
      {
        title: "Ask about the visit",
        description:
          "The buyer can tap a happy or sad face to describe the experience. A private form gives them space to explain what your team could improve.",
        snapshotTitle: "Customer feedback",
        records: [
          { label: "Question", value: "How was your visit?" },
          { label: "Public review", value: "Google" },
          { label: "Private feedback", value: "Dealership form" },
        ],
      },
      {
        title: "Reply and follow up",
        description:
          "Read Google and Facebook reviews in ZOP and reply from the same inbox. Follow up directly on private feedback when someone needs help.",
        snapshotTitle: "Review inbox",
        records: [
          { label: "Source", value: "Google" },
          { label: "Reply", value: "Published" },
          { label: "Website display", value: "Selected" },
        ],
      },
    ],
    flow: {
      label: "Website widget",
      title: "Your inbox and your website.",
      description:
        "Read every review in ZOP. Hand-pick the ones to feature on your website or automatically display those with four stars or more. That choice only affects the widget.",
      moreLink: {
        href: "/#reviews-heading",
        label: "Try the website filter",
      },
      isReviewSummary: true,
      items: [
        { icon: "chat", text: "Reply to customers in ZOP" },
        { icon: "star", text: "Select featured reviews" },
        { icon: "site", text: "Publish to your ZOP website" },
      ],
    },
    toolsHeading: "Review management",
    tourIndex: 6,
    nextModule: { href: "/inventory", icon: "car", label: "Explore Inventory" },
    endLabel: "Book a demo",
    endHeading: "See how reviews fit into delivery.",
    endDescription: "Walk through the invitation, review inbox and website widget.",
  },

  "mobile-app": {
    id: "mobile-app",
    pageClass: "module-page mobile-app-page",
    metaTitle: "ZOP Dealer mobile app for iOS and Android | ZOP Dealer",
    metaDescription:
      "Take the full ZOP web app onto the lot. Scan VINs and IDs, document inspections and use your phone’s camera and location tools during test drives.",
    heroLabel: "ZOP Mobile app",
    heroIcon: "mobile",
    heroTitleLine1: "Your dealership",
    heroTitleAccent: "in your pocket.",
    heroDescription:
      "Take the full ZOP web app onto the lot. Scan VINs and IDs, document inspections and use your phone’s camera and location tools during test drives.",
    showStoreButtons: true,
    demoTitle: "On the lot",
    demoScenes: [
      { label: "Inspection", ariaLabel: "Inspection example", kind: "mobile-inspection" },
      { label: "Test drive", ariaLabel: "Test drive example", kind: "mobile-drive" },
      { label: "Delivery", ariaLabel: "Delivery example", kind: "mobile-delivery" },
    ],
    walkthroughLabel: "Mobile app in action",
    walkthroughHeading: "One vehicle, three mobile workflows.",
    walkthroughSteps: [
      {
        title: "Inspect the vehicle",
        description:
          "Choose a custom inspection checklist and record each pass or fail. Add comments and attachments, then save the inspection against the vehicle’s stock number.",
        snapshotTitle: "Digital inspection",
        records: [
          { label: "Stock number", value: "Z2418" },
          { label: "Tires", value: "Pass" },
          { label: "Windshield", value: "Photo attached" },
        ],
      },
      {
        title: "Document the test drive",
        description:
          "Record the location, driver and vehicle details. Capture the customer’s acceptance in the app and take photos before and after the drive.",
        snapshotTitle: "Test drive record",
        records: [
          { label: "Location", value: "Brampton, ON" },
          { label: "Before and after", value: "Photos saved" },
          { label: "Driver acceptance", value: "Recorded" },
        ],
      },
      {
        title: "Confirm delivery",
        description:
          "The rep opens the delivery link, scans the VIN and photographs the odometer and all four sides. With permission, they photograph the buyer taking delivery and record the acknowledgement.",
        snapshotTitle: "Vehicle delivery",
        records: [
          { label: "VIN", value: "Matched" },
          { label: "Odometer", value: "18,420 km" },
          { label: "Buyer acknowledgement", value: "Received" },
        ],
      },
    ],
    flow: {
      label: "Digital delivery",
      title: "A last check before the keys change hands.",
      description:
        "Send the sales rep a link at pickup. The guided steps document the car, its condition and the buyer’s acceptance.",
      isReviewSummary: true,
      items: [
        { icon: "tick", text: "Scan the VIN" },
        { icon: "tick", text: "Photograph the odometer" },
        { icon: "tick", text: "Capture all four sides of the car" },
        { icon: "tick", text: "Take a customer photo with permission" },
        { icon: "tick", text: "Record the delivery acknowledgement" },
      ],
    },
    toolsHeading: "Mobile app features",
    tourIndex: 7,
    nextModule: { href: "/operations", icon: "chart", label: "Explore Operations" },
    endLabel: "Book a demo",
    endHeading: "See ZOP on a phone.",
    endDescription: "Ask for a walkthrough of an inspection, a test drive and a delivery.",
  },
};
