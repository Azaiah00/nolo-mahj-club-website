/* =========================================================
   EVENTS — edit this file to update the Events section.
   - date: 'YYYY-MM-DD'. No date yet? Use date: '' with dateTop / dateLabel (e.g. 'Date' / 'Soon').
   - Events whose date has passed move to "Recently at the table" automatically.
   - weekly: true + until: 'YYYY-MM-DD' shows the next upcoming date of a weekly event.
   - badge: 'free' | 'tickets' | 'soon'
   - cta.type: 'book' scrolls to the booking form with the experience preselected,
               'link' opens an outside page.
   ========================================================= */
window.NOLO_EVENTS = [
  {
    date: '2026-11-29', weekly: true, until: '2026-12-20', recurring: 'Every Sunday through Dec 20',
    title: 'Sunday Open Play',
    venue: 'The Regal Room, Nolensville',
    time: '6:00 – 9:00 PM',
    price: 'Free',
    badge: 'free',
    blurb: 'Free open play at our home venue. RSVP with The Regal Room, bring a set for every four players, and order a cocktail while you play.',
    cta: { type: 'link', label: 'RSVP', href: 'https://www.theregalroombyhs.com/events' }
  },
  {
    date: '', dateTop: 'Date', dateLabel: 'Soon',
    title: 'Beginner Mahjong Lesson',
    venue: 'Nolensville (venue announced with the date)',
    time: '3 hours',
    price: '$50 per person',
    badge: 'soon',
    blurb: 'Our next public lesson for total beginners. Seats go fast, so get on the list and you will hear first.',
    cta: { type: 'book', label: 'Join the list', pkg: 'Beginner Lesson' }
  },
  {
    date: '', dateTop: 'Date', dateLabel: 'Soon',
    title: 'Mamas & Minis Mahjong',
    venue: 'Nolensville',
    time: '2 hours',
    price: '$40 per mama + mini',
    badge: 'soon',
    blurb: 'Kids learn Mini Mahjer, the family-friendly version of the game, right alongside you. Ages 6 and up.',
    cta: { type: 'book', label: 'Join the list', pkg: 'Mamas & Minis' }
  },
  {
    date: '', dateTop: '2027', dateLabel: 'Apr',
    title: 'New Card Night',
    venue: 'Nolensville',
    time: 'Evening',
    price: 'Tickets soon',
    badge: 'soon',
    blurb: 'The 2027 National Mah Jongg League card lands in the spring. We will walk the new hands together, then play them.',
    cta: { type: 'book', label: 'Save my seat', pkg: 'Beginner Lesson' }
  }
];

window.NOLO_PAST = [
  { date: '2026-11-15', title: 'Mahjong Fundraiser for the Nolensville Food Pantry', place: 'The Regal Room, with Staci Irwin of Modern Woodmen' },
  { date: '2026-10-25', title: 'Mahjong Beginner Lesson', place: 'The Regal Room' },
  { date: '2026-10-19', title: 'Mamas & Minis Mahjong', place: 'StillWater Nolensville' },
  { date: '2026-09-13', title: 'Mahjong Beginner Lesson', place: 'The Regal Room' }
];
