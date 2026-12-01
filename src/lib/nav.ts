export type NavLink = { href: string; label: string };

export type NavGroup = {
  id: string;
  label: string;
  href: string;
  items: NavLink[];
};

/** Top bar + mobile menu. Short lists, high-intent links only. */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "tools",
    label: "Tools",
    href: "/tools",
    items: [
      { href: "/tools/bangladesh-nid-photocopy-size", label: "NID photocopy" },
      { href: "/tools/india-ration-card-photo", label: "Ration card photo" },
      { href: "/tools/compress-pdf-to-2mb", label: "Compress PDF to 2MB" },
      { href: "/tools/resize-image-to-20kb", label: "Resize to 20KB" },
      { href: "/tools/pakistan-cnic-photo", label: "CNIC photo" },
      { href: "/tools/heic-to-jpg", label: "HEIC to JPG" },
      { href: "/tools", label: "All tools" },
    ],
  },
  {
    id: "pdf",
    label: "PDF",
    href: "/tools/pdf-merger",
    items: [
      { href: "/tools/compress-pdf-to-2mb", label: "Compress to 2MB" },
      { href: "/tools/compress-pdf-to-500kb", label: "Compress to 500KB" },
      { href: "/tools/pdf-merger", label: "Merge PDF" },
      { href: "/tools/sign-pdf", label: "Sign PDF" },
      { href: "/tools/fill-pdf", label: "Fill PDF" },
      { href: "/tools/pdf-to-word", label: "PDF to Word" },
      { href: "/tools/pdf-to-excel", label: "PDF to Excel" },
    ],
  },
  {
    id: "photos",
    label: "Photos",
    href: "/tools/passport-photo-maker",
    items: [
      { href: "/tools/bangladesh-nid-photo", label: "Bangladesh NID" },
      { href: "/tools/pakistan-cnic-photo", label: "Pakistan CNIC" },
      { href: "/tools/uae-labour-card-photo", label: "UAE labour card" },
      { href: "/tools/saudi-driving-licence-photo", label: "Saudi licence" },
      { href: "/tools/passport-photo-maker", label: "Passport photo" },
      { href: "/tools/us-passport-photo", label: "US 2×2" },
      { href: "/passport-photo-sizes", label: "Passport sizes" },
      { href: "/countries", label: "All countries" },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    href: "/finance",
    items: [
      { href: "/finance/currency-converter", label: "Currency" },
      { href: "/finance/loan-emi-calculator", label: "EMI" },
      { href: "/finance/gst-calculator-india", label: "GST" },
      { href: "/finance/india-sip-calculator", label: "SIP" },
      { href: "/finance/india-income-tax-calculator", label: "India tax" },
      { href: "/finance/us-mortgage-calculator", label: "US mortgage" },
      { href: "/finance", label: "All calculators" },
    ],
  },
  {
    id: "more",
    label: "More",
    href: "/tools",
    items: [
      { href: "/tools/heic-to-pdf", label: "HEIC to PDF" },
      { href: "/tools/highlight-pdf", label: "Highlight PDF" },
      { href: "/tools/compare-pdf", label: "Compare PDF" },
      { href: "/tools/pdf-to-csv", label: "PDF to CSV" },
      { href: "/tools/redact-pdf", label: "Redact PDF" },
      { href: "/tools/bank-statement-to-excel", label: "Statement to Excel" },
      { href: "/tools/time-zone-converter", label: "Time zones" },
      { href: "/tools/qr-code-generator", label: "QR code" },
      { href: "/tools/wifi-speed-test", label: "Speed test" },
      { href: "/regions", label: "Regions" },
    ],
  },
];
