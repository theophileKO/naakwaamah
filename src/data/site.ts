// One place for facts that appear on several pages.
// Anything in [SQUARE BRACKETS] is waiting on Dr Vanderpuye and is listed in README.md under "Open items".

export const SITE = {
  name: 'Naa Kwaamah',
  practice: 'Baobab Psychological Services',
  clinician: 'Dr Naa Kwaamah Vanderpuye',
  shortName: 'Dr Vanderpuye',
  qualifications: 'BSc, MSc, MCAP, DClinPsy',
  hcpcNumber: '[HCPC number]',
  contactAddress: '[Contact address]',
  email: 'info@naakwaamah.com',
  url: 'https://www.naakwaamah.com',
  replyTime: '[reply time]',
  ghanaCrisisLine: '[Verified crisis line chosen by the practice]',
  social: {
    facebook: 'https://www.facebook.com/naakwaamahfdn',
    instagram: 'https://www.instagram.com/naakwaamahfmhc',
    twitter: 'https://twitter.com/naakwaamahfmhc',
  },
};

export const FEES = [
  { service: 'Intro call', length: '15 minutes, video', uk: 'Free', gh: 'Free', when: 'Before you commit to anything' },
  { service: 'Therapy session', length: 'Up to 60 minutes', uk: '£80', gh: 'GH₵800', when: 'Weekly or fortnightly, Friday to Sunday; evenings on request' },
  { service: 'Single Session Therapy', length: 'Up to 90 minutes', uk: '£120', gh: 'GH₵1,200', when: 'One focused session' },
  { service: 'Follow-up review', length: '[length]', uk: '[fee]', gh: '[fee]', when: 'Optional, three months after therapy ends' },
];

export const AVAILABILITY = ['Fridays 10 am to 6 pm', 'Saturdays 10 am to 6 pm', 'Sundays 12 pm to 6 pm'];

export const AREAS = [
  { group: 'Mood and worry', items: 'Anxiety and worry, depression and mood problems, bipolar, burnout and stress' },
  { group: 'Loss and change', items: 'Grief, loss and bereavement, life transitions, chronic pain' },
  { group: 'Past experiences', items: 'Trauma, abuse, self-harm' },
  { group: 'Self and identity', items: 'Self-esteem and self-criticism, personality patterns, spirituality, LGBTQ+ issues' },
  { group: 'Relationships', items: 'Relationships and communication issues' },
  { group: 'Neurodiversity', items: 'Autism and ADHD' },
];

export const THERAPIES = [
  { name: 'Cognitive Behavioural Therapy (CBT)', text: 'Practical, structured, and one of the most thoroughly evidenced therapies for anxiety, depression and PTSD.' },
  { name: 'Compassion-Focused Therapy (CFT)', text: 'Particularly powerful for self-criticism, shame and the inner critic. Builds the capacity to relate to yourself with warmth.' },
  { name: 'Cognitive Analytic Therapy (CAT)', text: 'Explores how past experiences shape relationships and behaviour, helping you relate more healthily to yourself and others.' },
  { name: 'Dialectical Behaviour Therapy (DBT) skills', text: 'Practical skills for managing intense emotions, getting through moments of distress and navigating relationships.' },
  { name: 'Acceptance and Commitment Therapy (ACT)', text: 'Helps you live alongside difficult thoughts and feelings rather than fighting them, while moving toward what matters most.' },
  { name: 'Internal Family Systems (IFS)', text: 'Explores the different parts of yourself and the roles they play. Helps you understand inner conflicts and work with protective parts.' },
];

export const MEMBERSHIPS = [
  'HCPC registered clinical psychologist',
  'BABCP accredited',
  'ACAT member (Cognitive Analytic Therapy)',
  'BACIP member (British Association of Christians in Psychology)',
  'AFT accredited, Foundation Certificate in Systemic Family Therapy',
];

export const THERAPY_NAV = [
  { href: '/therapy/', label: 'Therapy' },
  { href: '/fees-and-faqs/', label: 'Fees and FAQs' },
  { href: '/about/', label: 'About' },
  { href: '/foundation/', label: 'Foundation' },
];

export const FOUNDATION_NAV = [
  { href: '/', label: 'Therapy' },
  { href: '/foundation/', label: 'Foundation' },
  { href: '/devotionals/', label: 'Devotionals' },
  { href: '/blog/', label: 'Blog' },
];
