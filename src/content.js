// All sample content. Replace names, dates, hours and contact details before publishing.
export const school = {
  name: 'Tressway',
  phone: '(555) 014-0192',
  email: 'hello@tressway.example',
  address: '14 Sample Street, Your Town',
  hours: 'Monday to Friday, 9:00 to 17:00',
};

export const courses = [
  {
    slug: 'hair-foundation', name: 'Hair foundation', area: 'Hair', art: 'jar', bg: '#ffd9e0',
    weeks: 40, days: 'Four days a week', group: 12,
    line: 'Wash, section, cut and finish, from your first day with a comb to your first full client.',
    learn: ['Consultation and hair analysis', 'Sectioning and clean partings', 'One-length, graduated and layered cuts', 'Blow-drying, setting and pinning', 'Salon hygiene and client care'],
    blocks: [['Washing and sectioning', 10], ['Cutting', 10], ['Colour basics', 10], ['Finishing and clients', 10]],
    kit: ['Two pairs of shears', 'Cutting and tail combs', 'Sectioning clips', 'A training head'],
    who: 'Complete beginners. You need no experience, only comfortable shoes.',
  },
  {
    slug: 'hair-colour', name: 'Hair colour', area: 'Hair', art: 'tint', bg: '#ffc7a8',
    weeks: 16, days: 'Two days a week', group: 10,
    line: 'Read the starting shade, mix the right one, and put it exactly where you meant to.',
    learn: ['The colour wheel and undertones', 'Skin tests and strand tests', 'Root, full-head and gloss application', 'Foils and freehand lightening', 'Correcting a colour that went wrong'],
    blocks: [['Theory and testing', 4], ['Full-head colour', 5], ['Lightening', 5], ['Correction', 2]],
    kit: ['Tint bowls and brushes', 'Foils and a weaving comb', 'Swatch ring', 'Gloves and apron'],
    who: 'People who can already section and blow-dry hair, or who have finished Hair foundation.',
  },
  {
    slug: 'skin-and-facials', name: 'Skin and facials', area: 'Skin', art: 'serum', bg: '#cfe9e4',
    weeks: 20, days: 'Three days a week', group: 10,
    line: 'Learn how skin works, then learn the slow, careful hands that look after it.',
    learn: ['Skin structure and skin types', 'Spotting when not to treat', 'Cleansing, exfoliation and masks', 'Facial massage', 'Building a home routine for a client'],
    blocks: [['Skin science', 5], ['Core facial', 7], ['Massage', 5], ['Client practice', 3]],
    kit: ['Mask brushes and bowls', 'Reusable cloths', 'Headbands and wraps', 'A skin record book'],
    who: 'Beginners who like quiet, detailed work and talking with people.',
  },
  {
    slug: 'make-up', name: 'Make-up', area: 'Make-up', art: 'lipstick', bg: '#ffb3b0',
    weeks: 12, days: 'Two days a week', group: 12,
    line: 'Match any skin tone in daylight, then build a look that lasts through a long evening.',
    learn: ['Matching and mixing base shades', 'Brows, liner and lashes', 'Day, evening and occasion looks', 'Working with every age and skin tone', 'Keeping brushes and palettes clean'],
    blocks: [['Base and tone matching', 4], ['Eyes, brows and lips', 4], ['Full looks', 4]],
    kit: ['Twelve-piece brush roll', 'Mixing palette', 'Base and lip palettes', 'Brush cleaner'],
    who: 'Beginners, and hair students who want to offer both.',
  },
  {
    slug: 'nails', name: 'Nails', area: 'Nails', art: 'lacquer', bg: '#e6d3f2',
    weeks: 10, days: 'Two days a week', group: 10,
    line: 'Shape, prepare and polish until the line at the cuticle is clean every time.',
    learn: ['Nail structure and common conditions', 'Filing, shaping and cuticle care', 'Polish and gel application', 'Safe gel removal', 'Simple hand-painted designs'],
    blocks: [['Preparation and shape', 3], ['Polish and gel', 4], ['Design and clients', 3]],
    kit: ['Files and buffers', 'Cuticle tools', 'Practice hand', 'Twelve starter shades'],
    who: 'Beginners with a steady hand, or people who want to grow one.',
  },
  {
    slug: 'barbering', name: 'Barbering', area: 'Hair', art: 'brush', bg: '#bcdcf0',
    weeks: 24, days: 'Three days a week', group: 10,
    line: 'Fades, scissor work, beards and hot towels, taught chair by chair.',
    learn: ['Clipper guards and fades', 'Scissor over comb', 'Beard shaping', 'Hot-towel shaving', 'Running a busy chair'],
    blocks: [['Clippers and fades', 8], ['Scissor work', 7], ['Beards and shaving', 6], ['Chair practice', 3]],
    kit: ['Clippers and guards', 'Barber shears', 'Shaving brush and bowl', 'Neck brush and cape'],
    who: 'Beginners, and stylists who want to add short hair and beards.',
  },
];

export const terms = [
  { name: 'Wash and section', text: 'You start with a training head and a comb. Ten weeks of washing, detangling and clean partings, until your hands do it without asking.' },
  { name: 'Cut', text: 'Now the shears come out. You learn one line first, then angles, then layers, and you check every cut against the last.' },
  { name: 'Colour', text: 'Mixing, testing and painting. You learn why a shade turned out the way it did, and how to get the next one right.' },
  { name: 'Finish', text: 'Blow-drying, waves and pinning, on real people in the student salon, with a tutor beside the chair.' },
];

export const day = [
  { from: 9, to: 9.5, name: 'Set up', text: 'Clean stations, lay out tools.' },
  { from: 9.5, to: 11, name: 'Demonstration', text: 'A tutor works, you watch closely and ask.' },
  { from: 11, to: 13, name: 'Practice', text: 'Your turn, on a training head.' },
  { from: 13, to: 14, name: 'Lunch', text: 'The kitchen is on the first floor.' },
  { from: 14, to: 16.5, name: 'Student salon', text: 'Clients booked for students, tutors on the floor.' },
  { from: 16.5, to: 17, name: 'Review', text: 'What worked, and what to repeat tomorrow.' },
];

export const faqs = [
  ['Do I need any experience?', 'Not for most courses. Hair colour is the exception: you should be able to section and blow-dry first.'],
  ['Is the kit included?', 'Each course page lists the kit you will use. The admissions desk will tell you what is included and what you keep.'],
  ['Can I study while working?', 'The two-day courses are the easiest to fit around a job. Tell us your hours when you apply and we will suggest one.'],
  ['When can I start?', 'Ask for the next intake when you apply. Groups are small, so places are given in the order people confirm.'],
  ['Can I visit before I apply?', 'Yes. Visits last about an hour and you can watch a class.'],
];
