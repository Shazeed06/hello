export type IpoItem = {
  name: string;
  slug: string;
  gmpSlug?: string;
  type: "Mainboard" | "SME";
  priceBand: string;
  upperPrice: number;
  lotSize: number;
  gmp: number;
  status: "Open" | "Upcoming" | "Closed" | "Allotment Out" | "Listed";
  openDate: string;
  closeDate: string;
  listingDate?: string;
  issueSize?: string;
  registrar: "KFintech" | "Link Intime" | "Bigshare" | "Cameo" | "Other";
  registrarUrl: string;
  description?: string;
};

export const OFFICIAL_REGISTRARS = [
  {
    name: "KFintech IPO Status",
    url: "https://ris.kfintech.com/ipostatus/",
    description: "Official registrar portal for major Indian mainboard IPO allotments.",
  },
  {
    name: "MUFG Intime (Link Intime) IPO Status",
    url: "https://linkintime.co.in/initial_offer/public-issues.html",
    description: "Official registrar portal for leading mainboard and SME public issues.",
  },
  {
    name: "Bigshare Services",
    url: "https://ipo.bigshareonline.com/ipo_status.html",
    description: "Primary registrar for NSE Emerge and BSE SME IPO allotments.",
  },
  {
    name: "BSE India Application Status",
    url: "https://www.bseindia.com/investors/appli_check.aspx",
    description: "Direct exchange portal to verify IPO allotment using PAN and Application Number.",
  },
];

export const ALL_IPOS: IpoItem[] = [
  {
    name: "Reliance Jio Platforms",
    slug: "reliance-jio-ipo",
    gmpSlug: "jio-ipo-gmp-today",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (RHP awaited)",
    closeDate: "Pending Filing",
    issueSize: "Market estimates awaited",
    registrar: "KFintech",
    registrarUrl: "https://ris.kfintech.com/ipostatus/",
    description: "Reliance Industries' telecom and digital services arm — dates, price band, and registrar will be confirmed once an official RHP is filed with SEBI.",
  },
  {
    name: "National Stock Exchange (NSE)",
    slug: "nse-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (SEBI clearance awaited)",
    closeDate: "Pending DRHP/RHP",
    issueSize: "Offer for Sale (TBA)",
    registrar: "Other",
    registrarUrl: "https://www.bseindia.com/investors/appli_check.aspx",
    description: "India's largest equity and derivatives exchange. Official DRHP re-filing, price band, and listing dates await SEBI approval.",
  },
  {
    name: "Zepto (KiranaKart Technologies)",
    slug: "zepto-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (RHP awaited)",
    closeDate: "Pipeline",
    issueSize: "Draft filing in progress",
    registrar: "Link Intime",
    registrarUrl: "https://linkintime.co.in/initial_offer/public-issues.html",
    description: "Quick-commerce platform preparing for domestic public listing; final issue size, price band, and dates await SEBI RHP clearance.",
  },
  {
    name: "PhonePe Limited",
    slug: "phonepe-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (DRHP/RHP awaited)",
    closeDate: "Pipeline",
    issueSize: "TBA",
    registrar: "KFintech",
    registrarUrl: "https://ris.kfintech.com/ipostatus/",
    description: "Leading UPI payments and financial-services platform exploring Indian exchange listing; official dates and valuation await SEBI prospectus.",
  },
  {
    name: "OYO Rooms (Oravel Stays)",
    slug: "oyo-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (RHP awaited)",
    closeDate: "Pipeline",
    issueSize: "TBA",
    registrar: "Link Intime",
    registrarUrl: "https://linkintime.co.in/initial_offer/public-issues.html",
    description: "Hospitality-tech platform in the domestic IPO pipeline; final issue terms depend on updated SEBI prospectus filings.",
  },
  {
    name: "Hero FinCorp",
    slug: "hero-fincorp-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (RHP awaited)",
    closeDate: "Pipeline",
    issueSize: "₹3,668 Cr (DRHP filed)",
    registrar: "KFintech",
    registrarUrl: "https://ris.kfintech.com/ipostatus/",
    description: "NBFC arm of Hero MotoCorp; filed DRHP for ₹3,668 Cr issue (fresh + OFS). Price band and subscription dates await RHP filing.",
  },
  {
    name: "Razorpay",
    slug: "razorpay-ipo",
    type: "Mainboard",
    priceBand: "TBA (RHP awaited)",
    upperPrice: 0,
    lotSize: 0,
    gmp: 0,
    status: "Upcoming",
    openDate: "TBA (Pipeline)",
    closeDate: "Pipeline",
    issueSize: "TBA",
    registrar: "KFintech",
    registrarUrl: "https://ris.kfintech.com/ipostatus/",
    description: "Payments and business-banking fintech preparing for public markets after completing its India domicile shift.",
  },
];
