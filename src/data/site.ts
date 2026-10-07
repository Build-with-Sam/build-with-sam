// Single source of truth for brand, contact links and navigation.

export const site = {
  brand: 'Build with Sam',
  person: 'Tochukwu Samuel Onwegba',
  shortName: 'Sam',
  role: 'AI automation engineer',
  positioning:
    'I find where your business loses leads, time and revenue, and build the AI systems that close the gap.',
  location: 'Lagos, Nigeria',
  timezone: 'WAT (UTC+1)',
  email: 'onwegbatochukwu@gmail.com',
  calendly: 'https://calendly.com/onwegbatochukwu/30min',
  whatsappNumber: '2348167211483',
  whatsappDisplay: '+234 816 721 1483',
  signOff: "Let's find the leak.",
};

/** WhatsApp click-to-chat link with a pre-filled message. */
export function whatsappLink(text = "Hi Sam, I found you through your website and I'd like to talk about automating part of my business.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const solutionsNav = [
  { href: '/solutions/home-services', label: 'Home services', note: 'HVAC, roofing, plumbing' },
  { href: '/solutions/lead-management', label: 'Lead management', note: 'Agencies, B2B, service firms' },
  { href: '/solutions/ecommerce', label: 'E-commerce', note: 'Shopify & WooCommerce stores' },
];

export const mainNav = [
  { href: '/work', label: 'Work' },
  { href: '/library', label: 'Library' },
  { href: '/demos/ai-receptionist', label: 'Demo' },
  { href: '/about', label: 'About' },
];
