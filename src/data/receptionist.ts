// Replay data for the AI receptionist demo. Fictional business: Ridgeline Heating & Air (Dayton, OH).
// The emergency scenario mirrors the real Claude Code run in library item CC-01.
// Times (t) are seconds from the start of the call.

export type StepId =
  | 'answered'
  | 'intent'
  | 'details'
  | 'urgency'
  | 'availability'
  | 'booked'
  | 'crm'
  | 'summary'
  | 'notify';

export type ReplayEvent =
  | { t: number; type: 'say'; who: 'caller' | 'agent'; text: string }
  | { t: number; type: 'step'; id: StepId; detail: string; status?: 'done' | 'skipped' | 'urgent' }
  | { t: number; type: 'field'; key: string; value: string; tone?: 'urgent' | 'ok' };

export interface Scenario {
  id: string;
  label: string;
  hint: string;
  caller: string;
  events: ReplayEvent[];
  summary: [string, string][];
  crm: { name: string; pipeline: string; stage: string; tags: string[]; fields: [string, string][] };
  alert: { title: string; tone: 'urgent' | 'normal' | 'none'; channel: string; lines: string[] } ;
}

export const business = {
  name: 'Ridgeline Heating & Air',
  agent: 'Riley',
  area: 'Dayton, OH metro',
};

export const steps: { id: StepId; label: string }[] = [
  { id: 'answered', label: 'Call answered' },
  { id: 'intent', label: 'Intent detected' },
  { id: 'urgency', label: 'Urgency assessed' },
  { id: 'details', label: 'Details captured' },
  { id: 'availability', label: 'Availability checked' },
  { id: 'booked', label: 'Appointment booked' },
  { id: 'crm', label: 'CRM updated' },
  { id: 'summary', label: 'Call summary written' },
  { id: 'notify', label: 'Team notified' },
];

export const scenarios: Scenario[] = [
  {
    id: 'emergency',
    label: 'Emergency: no heat',
    hint: 'Elderly occupant, furnace down overnight',
    caller: '+1 937-555-0142',
    events: [
      { t: 0.2, type: 'step', id: 'answered', detail: 'Picked up on ring 2 · 9:14 PM' },
      { t: 0.8, type: 'say', who: 'agent', text: 'Thanks for calling Ridgeline Heating & Air, this is Riley. How can I help?' },
      { t: 4.2, type: 'say', who: 'caller', text: "Hi, our furnace stopped working last night and my mum is 82. It's freezing in here. Can someone come out?" },
      { t: 8.6, type: 'step', id: 'intent', detail: 'Furnace repair · no heat' },
      { t: 8.9, type: 'field', key: 'Issue', value: 'Furnace not working, no heat since last night' },
      { t: 9.6, type: 'field', key: 'Occupants', value: 'Elderly resident (82)', tone: 'urgent' },
      { t: 10.1, type: 'step', id: 'urgency', detail: 'HIGH · no heat + vulnerable occupant', status: 'urgent' },
      { t: 10.3, type: 'field', key: 'Urgency', value: 'HIGH', tone: 'urgent' },
      { t: 10.8, type: 'say', who: 'agent', text: "I'm so sorry. Let's get your mum warm. I'm marking this as urgent. Can I take your name and the address?" },
      { t: 15.0, type: 'say', who: 'caller', text: 'Dana Reyes. 418 Willow Creek Drive, Kettering.' },
      { t: 17.6, type: 'field', key: 'Name', value: 'Dana Reyes' },
      { t: 17.9, type: 'field', key: 'Address', value: '418 Willow Creek Dr, Kettering OH' },
      { t: 18.2, type: 'field', key: 'Phone', value: '+1 937-555-0142 (caller ID)' },
      { t: 18.5, type: 'step', id: 'details', detail: 'Name, address, phone · in service area' },
      { t: 19.0, type: 'say', who: 'agent', text: 'Thanks, Dana. Is the furnace gas or electric, and roughly how old is it?' },
      { t: 22.4, type: 'say', who: 'caller', text: 'Gas. Maybe twelve years old?' },
      { t: 24.4, type: 'field', key: 'Equipment', value: 'Gas furnace, ~12 years' },
      { t: 24.8, type: 'step', id: 'availability', detail: 'Calendar checked · 3 open slots' },
      { t: 25.4, type: 'say', who: 'agent', text: "Our earliest technician slot is tomorrow at 9:00 AM. The call-out fee is $89, and it's credited toward the repair. Shall I book it?" },
      { t: 30.6, type: 'say', who: 'caller', text: 'Yes please. Is there anything sooner?' },
      { t: 33.0, type: 'say', who: 'agent', text: "Nine tomorrow is the earliest, but I'm flagging this to our on-call dispatcher right now. If a tech frees up tonight, they'll call you directly." },
      { t: 38.8, type: 'step', id: 'booked', detail: 'Thu 8 Oct · 9:00 AM · Furnace repair' },
      { t: 39.0, type: 'field', key: 'Appointment', value: 'Thu 8 Oct · 9:00 AM', tone: 'ok' },
      { t: 39.4, type: 'say', who: 'caller', text: 'Thank you so much.' },
      { t: 41.0, type: 'say', who: 'agent', text: "You're booked for 9 AM tomorrow and you'll get a text confirmation now. Keep your mum in the warmest room, and please don't use the oven for heat. Stay warm, Dana." },
      { t: 47.5, type: 'step', id: 'crm', detail: 'Contact created · stage → Booked' },
      { t: 48.4, type: 'step', id: 'summary', detail: 'Summary attached to the job' },
      { t: 49.3, type: 'step', id: 'notify', detail: 'On-call dispatcher · SMS + Slack', status: 'urgent' },
    ],
    summary: [
      ['Customer', 'Dana Reyes · +1 937-555-0142'],
      ['Location', '418 Willow Creek Dr, Kettering OH (in area)'],
      ['Service', 'Furnace repair · gas, ~12 years'],
      ['Problem', 'No heat since last night'],
      ['Urgency', 'HIGH: elderly occupant (82), no heat'],
      ['Appointment', 'Thu 8 Oct, 9:00 AM (earliest slot)'],
      ['Quoted', '$89 call-out, credited to repair'],
      ['Outcome', 'Booked + escalated to on-call dispatcher'],
      ['Follow-up', 'Call Dana if a tech frees up tonight'],
    ],
    crm: {
      name: 'Dana Reyes',
      pipeline: 'Service jobs',
      stage: 'Booked',
      tags: ['urgent', 'no-heat', 'vulnerable-occupant', 'ai-receptionist'],
      fields: [
        ['Job type', 'Furnace repair'],
        ['Equipment', 'Gas furnace, ~12 yrs'],
        ['Appointment status', 'Confirmed · SMS sent'],
        ['Source', 'Inbound call · after hours'],
        ['Call-out quoted', '$89'],
      ],
    },
    alert: {
      title: 'NEW URGENT HVAC JOB',
      tone: 'urgent',
      channel: 'SMS + #dispatch',
      lines: [
        'Dana Reyes · +1 937-555-0142',
        'No heat since last night · elderly occupant (82)',
        '418 Willow Creek Dr, Kettering',
        'Booked Thu 9:00 AM · gas furnace ~12 yrs',
        'Asked for sooner: call her if a tech frees up tonight',
      ],
    },
  },
  {
    id: 'routine',
    label: 'Routine: AC tune-up',
    hint: 'Price question that turns into a booking',
    caller: '+1 937-555-0177',
    events: [
      { t: 0.2, type: 'step', id: 'answered', detail: 'Picked up on ring 1 · 11:02 AM' },
      { t: 0.8, type: 'say', who: 'agent', text: 'Thanks for calling Ridgeline Heating & Air, this is Riley. How can I help?' },
      { t: 4.0, type: 'say', who: 'caller', text: 'Hi, how much is a tune-up for my AC? Ideally sometime next week.' },
      { t: 7.4, type: 'step', id: 'intent', detail: 'AC maintenance · price + booking' },
      { t: 7.7, type: 'field', key: 'Issue', value: 'AC tune-up (maintenance)' },
      { t: 8.2, type: 'step', id: 'urgency', detail: 'Normal · routine maintenance' },
      { t: 8.4, type: 'field', key: 'Urgency', value: 'Normal' },
      { t: 8.9, type: 'say', who: 'agent', text: "A tune-up is $129. I've got Thursday at 1 PM, or Friday at 10 AM or 3 PM. Would any of those work?" },
      { t: 14.0, type: 'step', id: 'availability', detail: 'Calendar checked · 3 open slots' },
      { t: 14.4, type: 'say', who: 'caller', text: "Friday at ten's good. It's Marcus Bell." },
      { t: 17.0, type: 'field', key: 'Name', value: 'Marcus Bell' },
      { t: 17.3, type: 'say', who: 'agent', text: 'Great, Marcus. What address is the unit at?' },
      { t: 19.8, type: 'say', who: 'caller', text: '27 Linden Avenue, Oakwood.' },
      { t: 22.0, type: 'field', key: 'Address', value: '27 Linden Ave, Oakwood OH' },
      { t: 22.3, type: 'field', key: 'Phone', value: '+1 937-555-0177 (caller ID)' },
      { t: 22.6, type: 'step', id: 'details', detail: 'Name, address, phone · in service area' },
      { t: 23.0, type: 'step', id: 'booked', detail: 'Fri 9 Oct · 10:00 AM · AC tune-up' },
      { t: 23.2, type: 'field', key: 'Appointment', value: 'Fri 9 Oct · 10:00 AM', tone: 'ok' },
      { t: 23.6, type: 'say', who: 'agent', text: "You're all set for Friday at 10 AM. You'll get a text confirmation and a reminder the day before. Anything else I can help with?" },
      { t: 29.4, type: 'say', who: 'caller', text: "No, that's it. Thanks!" },
      { t: 31.4, type: 'step', id: 'crm', detail: 'Contact created · stage → Booked' },
      { t: 32.2, type: 'step', id: 'summary', detail: 'Summary attached to the job' },
      { t: 33.0, type: 'step', id: 'notify', detail: 'Added to tomorrow’s schedule digest' },
    ],
    summary: [
      ['Customer', 'Marcus Bell · +1 937-555-0177'],
      ['Location', '27 Linden Ave, Oakwood OH (in area)'],
      ['Service', 'AC tune-up'],
      ['Urgency', 'Normal'],
      ['Appointment', 'Fri 9 Oct, 10:00 AM'],
      ['Quoted', '$129 tune-up'],
      ['Outcome', 'Booked · confirmation + reminder scheduled'],
      ['Follow-up', 'Offer maintenance plan at visit'],
    ],
    crm: {
      name: 'Marcus Bell',
      pipeline: 'Service jobs',
      stage: 'Booked',
      tags: ['maintenance', 'ac', 'ai-receptionist'],
      fields: [
        ['Job type', 'AC tune-up'],
        ['Appointment status', 'Confirmed · reminder queued'],
        ['Source', 'Inbound call · business hours'],
        ['Price quoted', '$129'],
      ],
    },
    alert: {
      title: 'New booking',
      tone: 'normal',
      channel: 'Daily schedule digest',
      lines: ['Marcus Bell · AC tune-up', 'Fri 9 Oct, 10:00 AM · 27 Linden Ave, Oakwood', 'Quoted $129 · reminder queued'],
    },
  },
  {
    id: 'out-of-area',
    label: 'Out of service area',
    hint: 'The agent declines politely and logs the lead',
    caller: '+1 614-555-0110',
    events: [
      { t: 0.2, type: 'step', id: 'answered', detail: 'Picked up on ring 1 · 2:37 PM' },
      { t: 0.8, type: 'say', who: 'agent', text: 'Thanks for calling Ridgeline Heating & Air, this is Riley. How can I help?' },
      { t: 4.0, type: 'say', who: 'caller', text: "Hi, I need a quote for a new water heater. I'm in Columbus, near Easton." },
      { t: 8.0, type: 'step', id: 'intent', detail: 'Water heater install · quote' },
      { t: 8.3, type: 'field', key: 'Issue', value: 'Water heater replacement (quote)' },
      { t: 8.6, type: 'field', key: 'Address', value: 'Columbus, OH (Easton)' },
      { t: 9.0, type: 'step', id: 'urgency', detail: 'Normal · outside service area' },
      { t: 9.2, type: 'field', key: 'Urgency', value: 'Normal' },
      { t: 9.6, type: 'say', who: 'agent', text: "Thanks for thinking of us. Unfortunately Columbus is outside our service area. We cover the Dayton metro. I don't want to book a visit we can't make." },
      { t: 15.4, type: 'say', who: 'caller', text: 'Ah, okay. Do you know anyone up here?' },
      { t: 17.6, type: 'say', who: 'agent', text: "I can't recommend a specific company, but I can take your name and number so our office can follow up if we expand north. Would that be okay?" },
      { t: 23.4, type: 'say', who: 'caller', text: "Sure, it's Priya Shah." },
      { t: 25.2, type: 'field', key: 'Name', value: 'Priya Shah' },
      { t: 25.5, type: 'field', key: 'Phone', value: '+1 614-555-0110 (caller ID)' },
      { t: 25.8, type: 'step', id: 'details', detail: 'Name, phone · outside service area' },
      { t: 26.2, type: 'step', id: 'availability', detail: 'Not checked: out of area', status: 'skipped' },
      { t: 26.4, type: 'step', id: 'booked', detail: 'No booking: out of area', status: 'skipped' },
      { t: 26.6, type: 'field', key: 'Appointment', value: 'None (out of area)' },
      { t: 27.0, type: 'say', who: 'agent', text: "Thanks, Priya. I've noted it. Sorry we couldn't help this time, and good luck with the install." },
      { t: 31.6, type: 'step', id: 'crm', detail: 'Contact created · stage → Not a fit (area)' },
      { t: 32.4, type: 'step', id: 'summary', detail: 'Summary logged for weekly review' },
      { t: 33.2, type: 'step', id: 'notify', detail: 'No alert, no wasted dispatcher time', status: 'skipped' },
    ],
    summary: [
      ['Customer', 'Priya Shah · +1 614-555-0110'],
      ['Location', 'Columbus, OH: outside service area'],
      ['Service', 'Water heater replacement (quote)'],
      ['Urgency', 'Normal'],
      ['Qualification', 'Not a fit: out of area'],
      ['Outcome', 'Declined politely · contact logged'],
      ['Follow-up', 'Include in expansion-area list'],
    ],
    crm: {
      name: 'Priya Shah',
      pipeline: 'Service jobs',
      stage: 'Not a fit (area)',
      tags: ['out-of-area', 'water-heater', 'ai-receptionist'],
      fields: [
        ['Job type', 'Water heater install'],
        ['Appointment status', 'None'],
        ['Source', 'Inbound call · business hours'],
        ['Region', 'Columbus (outside area)'],
      ],
    },
    alert: {
      title: 'No alert sent',
      tone: 'none',
      channel: 'Logged for weekly review',
      lines: ['Out-of-area enquiry handled by the receptionist', 'Nobody on the team was interrupted'],
    },
  },
];
