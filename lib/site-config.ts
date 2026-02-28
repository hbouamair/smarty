/**
 * Site configuration. Replace placeholder values with your real info.
 * Leave email/phone empty to show "Contact form only". Set social href to "" to hide that link.
 */
export const siteConfig = {
  contact: {
    email: "", // e.g. "hello@smarty.com" or "" for contact form only
    phone: "", // e.g. "+33 6 12 34 56 78" or ""
    location: "Available Worldwide",
  },
  social: [
    { name: "Instagram", href: "", color: "from-pink-500 to-purple-500" },
    { name: "YouTube", href: "", color: "from-red-500 to-red-600" },
    { name: "Facebook", href: "", color: "from-blue-500 to-blue-600" },
  ],
  /** Formspree form ID for contact form (e.g. "xyzzzzzz"). Get one at formspree.io. Empty = form posts to console only. */
  formspreeFormId: process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "",
  /** Site URL for SEO (e.g. "https://smartybachata.com") */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://smartybachata.com",
};
