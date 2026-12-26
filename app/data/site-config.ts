// app/data/site-config.ts
// Single source of truth for all client details. Update here and every
// section (header, hero, about, contact, footer, metadata) stays in sync.

export const site = {
  name: "Eric P. Rosberg",
  shortName: "Eric Rosberg",
  firstName: "Eric",
  initials: "ER",
  title: "Loan Originator",
  company: " NEXALending Mortgage",
  keywords: [
    "Mortgage Broker",
    "VA Loans",
    "First-Time Buyers",
    "Divorce Mortgage Solutions",
    "Refinance",
  ],
  seoTitle:
    "Eric P. Rosberg | Mortgage Broker | VA Loans | First-Time Buyers | Divorce Mortgage Solutions | Refinance",
  seoDescription:
    "Eric P. Rosberg, Loan Originator (NMLS 1691120). Competitive rates and a fast, simple mortgage experience for VA loans, first-time buyers, divorce mortgage solutions and refinancing.",

  // Optional headshot. Drop a photo in /public/img and set the path,
  // e.g. "/img/eric-rosberg.jpg". While null, an elegant monogram is shown.
  headshot: null as string | null,

  phone: {
    display: "603-817-6004",
    href: "tel:+16038176004",
  },
  directPhone: {
    display: "561-855-1178",
    href: "tel:+15618551178",
  },
  email: {
    display: "erosberg@nexalending.com",
    href: "mailto:erosberg@nexalending.com",
  },
  nmls: "1691120",
  nmlsVerifyUrl:
    "http://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/1691120",

  address: {
    line1: "146 Morning Dew Circle, Jupiter FL 33458",
    line2: "Philadelphia, FL 33458",
    mapsUrl:
      "https://www.google.com/maps/search/146+Morning+Dew+Circle,+Jupiter+FL+33458?entry=gmail&source=g",
    embedUrl:
      "https://www.google.com/maps/search/146+Morning+Dew+Circle,+Jupiter+FL+33458?entry=gmail&source=g",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/eric-rosberg-5298b6240",
    facebook: "https://www.facebook.com/eric.rosberg/",
    zillow: "https://www.zillow.com/lender-profile/erosberg5/",
  },

  about: [
    "Navigating the home buying process can be difficult, so it's important to find the right partner. I recognize that every financing situation is unique, so when you work with me I will make sure that you're receiving competitive rates and that your experience is exceptionally fast and simple.",
    "We are here to assist you from application to closing and beyond. We strive to build a lifetime relationship with you so that we can be your mortgage lender of choice for years to come.",
    "Let me guide you through one of life's biggest purchase decisions and put me to work!",
  ],

  disclaimer:
    "All loans subject to underwriting approval. Certain restrictions apply. Call for details.  NEXALending Mortgage, Inc. is an FHA Approved Lending Institution and is not acting on behalf of or at the direction of HUD/FHA or the Federal Government. Certificate of Eligibility required for VA loans. NMLS #1691120 NMLS 3029 (www.nmlsconsumeraccess.org). Equal Housing Opportunity.",
} as const;

export type Site = typeof site;
