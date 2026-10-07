// Portfolio categories, taken from the workflow sheet (plus Operations & Reporting).
// `leak` is the business problem each category answers, used on the homepage.

export const categories = [
  {
    id: 'ai-receptionist',
    label: 'AI Receptionist',
    leak: 'Missed calls and unanswered messages',
    blurb: 'Voice and chat agents that answer, qualify, book and hand off, around the clock.',
  },
  {
    id: 'crm-lead-capture',
    label: 'CRM Lead Capture',
    leak: 'Leads that wait, go unqualified or never reach the CRM',
    blurb: 'Capture from every channel, score with AI, write to the CRM and alert the right person.',
  },
  {
    id: 'follow-up-tracking',
    label: 'Follow-up & Tracking',
    leak: 'Follow-ups and reviews nobody remembers to send',
    blurb: 'Sequences that stop when people reply, review requests, cart recovery and fulfilment.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce Support & Leads',
    leak: 'Store questions and VIP orders piling up in the inbox',
    blurb: 'Support agents for order status, after-sales and store operations, plus high-value order alerts.',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    leak: 'Stock-outs you only notice when a customer complains',
    blurb: 'Low-stock alerts, reorder suggestions, stock checks and bulk catalogue updates.',
  },
  {
    id: 'operations-reporting',
    label: 'Operations & Reporting',
    leak: 'Hours lost to admin, reporting and publishing',
    blurb: 'AI agents that run back-office routines and put a clear daily report in front of the owner.',
  },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof categories)[number]
>;

export const tierLabel = {
  client: 'Client project',
  sanitized: 'Sanitized rebuild',
  demo: 'Demo build',
  community: 'Adapted n8n template',
} as const;
