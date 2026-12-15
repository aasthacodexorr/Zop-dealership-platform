import type { Product, ProductFeature, ProductGroup, TourStep } from "@/types";

interface RawProduct {
  id: Product["id"];
  name: string;
  ic: Product["icon"];
  sub: string;
  title: string;
  bullets: string[];
  groups: [string, [string, string, ProductFeature["icon"], string?][]][];
}

const RAW_PRODUCTS: RawProduct[] = [
  {
    id: "inventory",
    name: "Inventory",
    ic: "car",
    sub: "Purchases, costs and market values",
    title: "Know what each car costs.",
    bullets: [
      "Import an auction purchase or record a vehicle bought from the public.",
      "Scan receipts with AI and track payment, ownership and title documents.",
      "Pull CARFAX reports and compare live wholesale and retail values in ZOP.",
    ],
    groups: [
      [
        "Purchases",
        [
          [
            "Auction purchases",
            "Import the purchase details from an auction and add the vehicle to inventory.",
            "car",
          ],
          [
            "Public purchases",
            "Record a vehicle bought directly from a private seller and upload the purchase paperwork.",
            "people",
            "buy from public private party",
          ],
          [
            "Purchase reconciliation",
            "Match the imported purchase to the vehicle and invoice, then correct any missing or outdated details.",
            "file",
            "purchase matching",
          ],
          [
            "Payment and title tracking",
            "Attach proof of payment and record the dates the title was received and transferred, with supporting documents.",
            "folder",
            "ownership vehicle paid title received transferred",
          ],
        ],
      ],
      [
        "Cost and value",
        [
          [
            "Purchase documents",
            "Upload purchase details and supporting files so your team can find the original paperwork by vehicle.",
            "file",
          ],
          [
            "Expenses and AI receipts",
            "Upload an expense receipt, have AI read the details and check the amount against the right stock number.",
            "scan",
            "AI expense receipt capture",
          ],
          [
            "CARFAX market valuations",
            "See real-time wholesale and retail values powered by CARFAX, right in the inventory module.",
            "chart",
            "valuation real time pricing",
          ],
        ],
      ],
      [
        "Vehicle records",
        [
          [
            "VIN scanner and decoder",
            "Scan the VIN on the lot or enter it at the desk to populate vehicle details.",
            "scan",
          ],
          [
            "CARFAX history reports",
            "Order and pull CARFAX reports directly from ZOP. Choose whether to show a report on the vehicle listing.",
            "file",
            "car fax",
          ],
          [
            "Lien checks",
            "Check for outstanding liens alongside the vehicle history before preparing the car for sale.",
            "file",
            "lien check",
          ],
          [
            "Provincial disclosures",
            "Manage vehicle disclosures for Ontario (OMVIC), Alberta (AMVIC) and British Columbia (Vehicle Sales Authority of BC, or VSA).",
            "folder",
            "disclosure BC",
          ],
        ],
      ],
      [
        "Listings",
        [
          [
            "AI vehicle descriptions",
            "Generate a listing description from vehicle details, then edit the copy before publishing.",
            "spark",
            "AI description generation",
          ],
          [
            "Vehicle image overlays",
            "Upload vehicle photos and apply branded overlays to your inventory images.",
            "image",
            "photo branding",
          ],
          [
            "QR window stickers",
            "Print a window sticker with a QR code so shoppers on the lot can open the vehicle listing on their phone.",
            "qr",
            "window sticks",
          ],
        ],
      ],
      [
        "On the lot",
        [
          [
            "Digital vehicle inspections",
            "Build inspection checklists, record results in the mobile app and keep each inspection with its stock number.",
            "tick",
            "DVI",
          ],
          [
            "Test drive forms",
            "Start from the vehicle and prepare the forms for the customer’s test drive.",
            "file",
          ],
          [
            "Multi-location inventory",
            "Manage photos, pricing and vehicle details across your dealership locations.",
            "car",
          ],
          [
            "Inventory exports",
            "Syndicate listings to AutoTrader and CarGurus, and publish vehicles to Facebook and Instagram.",
            "meg",
            "syndication trader FB",
          ],
        ],
      ],
    ],
  },
  {
    id: "websites",
    name: "Websites",
    ic: "site",
    sub: "Vehicle search and digital retailing",
    title: "Help shoppers narrow the list.",
    bullets: [
      "Give buyers a fast, mobile-first website with advanced vehicle filters.",
      "Let shoppers revisit, favourite and compare cars before a test drive.",
      "Collect inquiries through custom forms with optional one-time passcodes.",
    ],
    groups: [
      [
        "Discovery",
        [
          [
            "Mobile-first dealer sites",
            "Show your brand and inventory on a fast-loading dealership website designed for phones.",
            "mobile",
            "speed",
          ],
          [
            "Search engine optimization",
            "Help search engines discover your dealership and vehicle listings with SEO-friendly pages.",
            "search",
            "SEO",
          ],
          [
            "Advanced vehicle search",
            "Use advanced filters to narrow inventory by the details shoppers care about.",
            "filter",
            "advanced filtering",
          ],
        ],
      ],
      [
        "Shopping tools",
        [
          [
            "Recently viewed vehicles",
            "Help shoppers pick up where they left off with the cars they viewed most recently.",
            "clock",
          ],
          [
            "Favourites and comparison",
            "Let shoppers save their favourite vehicles and compare the options side by side.",
            "star",
            "add to favorites compare",
          ],
          [
            "Feature categories and cards",
            "Group equipment into categories and highlight key options on digital feature cards.",
            "site",
            "advanced features",
          ],
        ],
      ],
      [
        "Online retail",
        [
          [
            "Digital retailing",
            "Let a buyer estimate payments and explore financing before visiting the showroom.",
            "deals",
          ],
          [
            "Trade-in forms",
            "Collect the details of a vehicle a shopper wants to trade in.",
            "car",
            "trade value",
          ],
          [
            "Online credit applications",
            "Offer a full or multi-step application for vehicle financing.",
            "file",
          ],
        ],
      ],
      [
        "Lead capture",
        [
          [
            "Custom forms and OTP",
            "Build single-page or multi-step web forms and verify submissions with a one-time passcode.",
            "scan",
            "multistep forms OTP verification",
          ],
          [
            "Test drive requests",
            "Take appointment requests for a specific vehicle directly from its listing.",
            "cal",
          ],
          [
            "InstaChat",
            "Answer website visitors, capture leads and use saved replies for common questions.",
            "chat",
            "live chat",
          ],
          [
            "Reviews widget",
            "Display selected Google and Facebook reviews on your ZOP website.",
            "star",
          ],
        ],
      ],
    ],
  },
  {
    id: "crm",
    name: "CRM",
    ic: "people",
    sub: "Leads, assignments and follow-up",
    title: "Know who to call next.",
    bullets: [
      "Collect inquiries from Meta, AutoTrader, CarGurus, Carpages and your website.",
      "Assign leads automatically and capture details in custom fields.",
      "Book visits and send reminders by SMS, email and in the web app.",
    ],
    groups: [
      [
        "Lead capture",
        [
          [
            "Inbound lead integrations",
            "Bring leads from Meta, AutoTrader, CarGurus, Carpages and other connected third-party sources into the CRM.",
            "meg",
            "trader Facebook third party",
          ],
          [
            "Custom lead fields",
            "Capture details your team asks for, such as a preferred contact time or a trade-in timeline.",
            "file",
          ],
          [
            "Automatic lead assignment",
            "Route incoming leads to a salesperson automatically so each inquiry has an owner.",
            "people",
            "auto lead assignment",
          ],
        ],
      ],
      [
        "Follow-up",
        [
          [
            "Lead management",
            "Keep the source, vehicle of interest, assigned salesperson and notes together on each lead.",
            "people",
          ],
          [
            "Smart Views",
            "Save lead filters so each list stays up to date as the details change.",
            "filter",
          ],
          [
            "Appointment and activity management",
            "Book appointments, schedule calls, manage tasks and reassign follow-ups.",
            "cal",
            "activities",
          ],
          [
            "Notifications and reminders",
            "Send appointment and activity alerts by SMS, email and in the web app.",
            "chat",
            "text notifications",
          ],
        ],
      ],
      [
        "Showroom",
        [
          [
            "ID scanner",
            "Scan a customer’s identification to cut down on manual entry.",
            "scan",
            "licence license",
          ],
          [
            "Digital test drives",
            "Prepare test drive forms and capture the driver’s acceptance in the mobile app.",
            "car",
          ],
          [
            "Lead conversion",
            "Turn an interested prospect into a deal and create follow-up tasks.",
            "deals",
          ],
        ],
      ],
    ],
  },
  {
    id: "deals",
    name: "Deals & F&I",
    ic: "deals",
    sub: "Quotes, finance and delivery",
    title: "From the first quote to the keys.",
    bullets: [
      "Start with a pre-filled deal template, create quotes and track F&I gross.",
      "Move deals both ways with Dealertrack, use ZOP Flow or import a PDF.",
      "Send documents and guide your rep through delivery on a phone.",
    ],
    groups: [
      [
        "Desking",
        [
          [
            "Pre-populated deal templates",
            "Save common deal setups and start the next deal with the right fields filled in.",
            "folder",
            "prepopulated",
          ],
          [
            "Desking and quotes",
            "Compare financing options, create quotes and send the buyer a copy.",
            "deals",
          ],
          [
            "Broker-funded deals",
            "Manage the deal at the brokerage level when a broker arranges the funding.",
            "people",
            "brokerage financing",
          ],
        ],
      ],
      [
        "Finance and insurance",
        [
          [
            "Two-way Dealertrack integration",
            "Send deal details directly to Dealertrack and bring the updated deal back into ZOP.",
            "sync",
            "direct two way",
          ],
          [
            "Dealertrack PDF import",
            "Import a saved Dealertrack worksheet into ZOP from a PDF.",
            "file",
          ],
          [
            "ZOP Flow",
            "Bring a worksheet from Dealertrack into ZOP and fill supported provider forms in your browser.",
            "site",
          ],
          [
            "Warranty integrations",
            "Use ZOP Flow with Lubrico, Global, GVC, Sym-Tech and Lions.",
            "tick",
            "warranties providers symtech",
          ],
        ],
      ],
      [
        "Accounting",
        [
          [
            "Payment logs",
            "Record payments on the deal and look back at its payment history.",
            "deals",
            "deposit",
          ],
          [
            "Front-end and back-end gross",
            "Track the margin on the vehicle alongside finance and insurance (F&I) gross to see the deal’s total gross.",
            "chart",
            "profit front end back end",
          ],
          [
            "Sales commissions",
            "Manage the salesperson’s commission for each sale alongside the deal figures.",
            "people",
            "commissions managed",
          ],
          [
            "Printable deal summary",
            "Print a summary of the deal for your team or the deal file.",
            "file",
          ],
        ],
      ],
      [
        "Documents",
        [
          [
            "Bills of sale and forms",
            "Prepare customer documents including UCDA bills of sale, trade appraisals, deposit agreements and disclosures.",
            "file",
            "bill of sales",
          ],
          [
            "Digital deal jacket",
            "Store documents with the deal and tag each file by type so the next person can find it.",
            "folder",
            "document management tagging",
          ],
          [
            "Send documents",
            "Share deal documents with the customer by SMS or email.",
            "chat",
            "text message",
          ],
        ],
      ],
      [
        "Delivery",
        [
          [
            "Get-ready sheets",
            "Prepare a get-ready sheet so the team knows what work is left before pickup.",
            "tick",
            "get ready sheets",
          ],
          [
            "Delivery verification link",
            "Send the sales rep a link that prompts a VIN scan, an odometer photo and photos of all four sides of the car.",
            "scan",
            "delivery photographs",
          ],
          [
            "Digital delivery acknowledgement",
            "Photograph the customer taking delivery with their permission and record their acknowledgement of the handover.",
            "image",
            "acknowledgment proof of delivery",
          ],
          [
            "Review requests",
            "Invite the buyer to share feedback by text and email after delivery.",
            "star",
            "request review",
          ],
        ],
      ],
    ],
  },
  {
    id: "marketing",
    name: "Marketing",
    ic: "meg",
    sub: "Listings, social posts and Meta Ads",
    title: "Put each listing to work.",
    bullets: [
      "Send vehicles to listing partners and automate Facebook Marketplace posts.",
      "Publish straight to Facebook, Instagram and your Google Business Profile.",
      "Keep your Meta catalogue up to date for dynamic inventory ads.",
    ],
    groups: [
      [
        "Syndication",
        [
          [
            "EasySync inventory feeds",
            "Syndicate listings to AutoTrader, CarGurus, Kijiji, Carpages and Ontario Cars.",
            "sync",
            "inventory exports",
          ],
          [
            "Facebook Marketplace automation",
            "Schedule automatic posts that publish inventory directly to Facebook Marketplace. Add dealership branding to photos.",
            "cal",
            "FBMP auto posting",
          ],
          [
            "Messenger and InstaChat",
            "Respond to Facebook Marketplace inquiries in Messenger or InstaChat.",
            "chat",
          ],
        ],
      ],
      [
        "Social publishing",
        [
          [
            "Facebook and Instagram posts",
            "Select a vehicle in inventory and post it to your Facebook Page and Instagram account.",
            "image",
            "social media",
          ],
          [
            "Google Business Profile posts",
            "Publish vehicle updates from inventory directly to your Google Business Profile, formerly Google My Business.",
            "site",
            "GMB",
          ],
          [
            "Custom Meta posts",
            "Upload your own graphics and captions for Facebook and Instagram, including promotions beyond a specific vehicle.",
            "meg",
            "creative social publishing",
          ],
        ],
      ],
      [
        "Paid advertising",
        [
          [
            "Meta catalogue sync",
            "Push your vehicle catalogue to Meta and update the inventory feed from ZOP as stock changes.",
            "sync",
            "catalog inventory ads feed",
          ],
          [
            "Dynamic inventory ads",
            "Run paid automotive inventory ads (AIA) on Facebook and Instagram using vehicles from your connected Meta catalogue.",
            "meg",
            "dynamic inventory advertising",
          ],
          [
            "Meta Ads integration",
            "Bring vehicle-specific leads from your Meta campaigns back to the sales team.",
            "people",
            "Facebook ads",
          ],
        ],
      ],
    ],
  },
  {
    id: "operations",
    name: "Operations",
    ic: "chart",
    sub: "Workflows, reports and records",
    title: "Give every task an owner.",
    bullets: [
      "Build team workflows for vehicle preparation and delivery.",
      "Keep documents, verification photos and acknowledgements with the deal.",
      "Build custom reports and schedule PDF or CSV delivery.",
    ],
    groups: [
      [
        "Team workflows",
        [
          [
            "Workflows",
            "Organize recurring preparation tasks, customer follow-ups and delivery checks into repeatable workflows.",
            "tick",
            "workflow management",
          ],
          [
            "Activity reminders",
            "Manage team appointments and activities with alerts by text, email and in ZOP.",
            "cal",
            "SMS in app notifications",
          ],
          [
            "Vendor and expense management",
            "Keep vendor records and track what your store spends on each vehicle.",
            "deals",
          ],
        ],
      ],
      [
        "Record keeping",
        [
          [
            "Inspection records",
            "Find completed digital inspections, comments and attachments by stock number.",
            "folder",
            "DVI",
          ],
          [
            "Document tags",
            "Use tags in the deal jacket to sort contracts, warranty agreements and customer files.",
            "file",
            "tagging documents",
          ],
          [
            "Delivery records",
            "Verify the vehicle and keep the delivery acknowledgement available to the team.",
            "car",
            "acknowledgment",
          ],
        ],
      ],
      [
        "Reporting",
        [
          [
            "Custom reports",
            "Build reports around the inventory, lead and sales activity your team reviews.",
            "chart",
            "report builder",
          ],
          [
            "Scheduled reports",
            "Set a recurring report schedule so managers receive the figures when they need them.",
            "clock",
            "report scheduling",
          ],
          [
            "PDF and CSV reports",
            "Schedule a PDF for a meeting or a CSV for deeper analysis in a spreadsheet.",
            "file",
            "export",
          ],
        ],
      ],
    ],
  },
  {
    id: "reviews",
    name: "Reviews",
    ic: "star",
    sub: "Google and Facebook reviews",
    title: "Keep up with customer feedback.",
    bullets: [
      "Connect Google Business Profile and Facebook to read and reply in ZOP.",
      "Request reviews by SMS and email and give customers a private feedback form.",
      "Feature hand-picked reviews or set a four-star minimum for your website widget.",
    ],
    groups: [
      [
        "Review inbox",
        [
          [
            "Google reviews",
            "Connect your Google Business Profile (formerly Google My Business) and pull customer reviews into ZOP.",
            "star",
            "GMB",
          ],
          [
            "Facebook reviews",
            "Connect your Facebook Page to see customer reviews alongside Google feedback.",
            "chat",
            "FB reviews",
          ],
          [
            "Direct replies",
            "Respond to Google and Facebook reviews directly from ZOP.",
            "people",
            "reply responses",
          ],
        ],
      ],
      [
        "Customer feedback",
        [
          [
            "SMS and email invitations",
            "Request a review from the deal and send the customer a link by text message and email.",
            "chat",
            "review request",
          ],
          [
            "Experience check-in",
            "Ask how the visit went with a simple happy or unhappy face.",
            "people",
            "happy face sad face experience",
          ],
          [
            "Private feedback form",
            "Give customers a way to explain a concern directly to your team so the dealership can follow up.",
            "file",
          ],
        ],
      ],
      [
        "Website display",
        [
          [
            "Review selection",
            "Choose which reviews you want to feature on the dealership website.",
            "tick",
            "publish manage reviews",
          ],
          [
            "Automatic four-star filter",
            "Set your website widget to feature reviews rated four stars and up. The rule applies only to your website.",
            "filter",
            "4+ star 4 stars automation",
          ],
          [
            "ZOP reviews widget",
            "Add a selection of Google and Facebook reviews to your ZOP website.",
            "site",
            "review widget",
          ],
        ],
      ],
    ],
  },
  {
    id: "mobile-app",
    name: "Mobile app",
    ic: "mobile",
    sub: "Inspections, test drives and delivery",
    title: "Bring ZOP onto the lot.",
    bullets: [
      "Use the full web app feature set on iOS and Android, plus the phone’s camera and location tools.",
      "Inspect each vehicle and record test drives with before and after photos.",
      "Verify the VIN and capture the buyer’s acknowledgement at delivery.",
    ],
    groups: [
      [
        "Mobile tools",
        [
          [
            "Full mobile app",
            "Access the web app’s features on iOS and Android, with mobile tools for photos, scanning and location capture.",
            "mobile",
            "iPhone app",
          ],
          [
            "VIN and ID scanning",
            "Scan a vehicle identification number or customer ID with your phone.",
            "scan",
            "VIN scanner ID scanner",
          ],
          [
            "Inventory on the lot",
            "Add vehicle photos, update pricing and capture expense receipts while you’re next to the car.",
            "image",
          ],
        ],
      ],
      [
        "Inspections",
        [
          [
            "Custom inspection forms",
            "Build your own digital vehicle inspection checklist for the items your shop needs to check.",
            "file",
            "DVI",
          ],
          [
            "Pass, fail and attachments",
            "Mark each check as a pass or fail and add comments and attachments to explain what needs work.",
            "tick",
            "inspection notes",
          ],
          [
            "Stock number history",
            "Keep the completed inspection attached to the correct vehicle by stock number.",
            "folder",
            "vehicle inspection",
          ],
        ],
      ],
      [
        "Test drives",
        [
          [
            "Location and driver details",
            "Record the test drive location, customer information and vehicle details in the app.",
            "pin",
            "geolocation GPS",
          ],
          [
            "Before and after photos",
            "Document the vehicle’s condition with photos at the start and end of a digital test drive.",
            "image",
            "test drive photos",
          ],
          [
            "In-app acceptance",
            "Collect the customer’s test drive acknowledgement directly on the phone.",
            "tick",
            "acceptance acknowledgment",
          ],
        ],
      ],
      [
        "Handover",
        [
          [
            "Sales rep delivery link",
            "Open the delivery link on the rep’s phone and scan the VIN to verify the vehicle.",
            "scan",
          ],
          [
            "Odometer and vehicle photos",
            "Photograph the odometer and the front, rear, left and right sides of the vehicle.",
            "image",
            "four sides 4 sides",
          ],
          [
            "Customer handover",
            "With permission, take a delivery photo with the customer and record their acknowledgement.",
            "people",
            "delivery verification",
          ],
        ],
      ],
    ],
  },
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((p) => {
  const groups: ProductGroup[] = p.groups.map(([groupName, rawFeatures]) => ({
    name: groupName,
    features: rawFeatures.map(([name, description, icon, keywords]) => ({
      name,
      description,
      icon,
      keywords,
    })),
  }));

  return {
    id: p.id,
    name: p.name,
    icon: p.ic,
    subtitle: p.sub,
    title: p.title,
    bullets: p.bullets,
    groups,
    features: groups.flatMap((g) => g.features),
  };
});

export const SCREEN_TITLES = [
  "Inventory",
  "Vehicle listing",
  "Lead details",
  "Deal summary",
  "Listing channels",
  "Deal jacket",
  "Review inbox",
  "Mobile test drive",
] as const;

export const TOUR_STORY: TourStep[] = [
  {
    productIndex: 0,
    title: "Stock the vehicle",
    description:
      "A BMW M4 arrives from auction. Match the VIN and invoice, record payment and title transfer, then check CARFAX and liens. Add inspection and repair costs to the stock record.",
  },
  { 
    productIndex: 1,
    title: "Publish the listing",
    description:
      "Add the BMW’s photos, pricing and vehicle history to your dealership website. A shopper can compare payments and request a test drive.",
  },
  {
    productIndex: 4,
    title: "Reach more shoppers",
    description:
      "Send the BMW to your listing partners and schedule a Facebook Marketplace post. Use the same inventory feed in a Meta Ads campaign.",
  },
  {
    productIndex: 2,
    title: "Meet the buyer",
    description:
      "Jordan asks about the BMW. Assign the lead, confirm the appointment and send a reminder. At the showroom, scan their ID and start the test drive.",
  },
  {
    productIndex: 7,
    title: "Take a test drive",
    description:
      "The rep confirms the car and location, takes photos and records Jordan’s acceptance in the app. After the drive, the rep photographs the car again.",
  },
  {
    productIndex: 3,
    title: "Prepare the deal",
    description:
      "Compare payment options with Jordan and transfer the deal through Dealertrack. Use ZOP Flow to fill the warranty provider’s form in the browser.",
  },
  {
    productIndex: 5,
    title: "Hand over the keys",
    description:
      "File the signed documents in the deal jacket. Scan the VIN and capture delivery photos and Jordan’s acknowledgement. Review front-end and back-end gross and record the sales commission.",
  },
  {
    productIndex: 6,
    title: "Ask about the experience",
    description:
      "Send a review request by SMS and email. Read and respond to Google and Facebook reviews in ZOP, then select feedback for the dealership website.",
  },
];
