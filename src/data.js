// Static content for the app. Edit these to match current marina offerings/prices.
// Source: https://www.wtownmarina.com

export const marina = {
  name: 'Williamstown Marina',
  tagline: 'Williamstown Lake · Northern Kentucky',
  blurb:
    'Pontoon rentals, gas service, live music, and dockside dining on beautiful Williamstown Lake.',
  address: '290 Boat Dock Rd, Williamstown, KY 41097',
  phone: '859-823-0645',
  phoneRaw: '18598230645',
  email: 'wtownmarina@gmail.com',
  website: 'https://www.wtownmarina.com',
  mapsQuery: '290 Boat Dock Rd, Williamstown, KY 41097',
  logo: 'https://static.wixstatic.com/media/214dde_25fe55bdb7e04238a5f10ab7b8d1038b~mv2.png',
};

// Rentals shown on the Rentals + Book screens.
// NOTE: Prices below are placeholders — update `price` with the marina's current rates.
export const rentals = [
  {
    id: 'pontoon-half',
    name: 'Pontoon — Half Day',
    price: 'Call for rate',
    duration: '4 hours',
    capacity: 'Up to 10 guests',
    desc: 'Cruise the lake for a half day. Life jackets included. Great for a relaxed afternoon on the water.',
    emoji: '⛴️',
  },
  {
    id: 'pontoon-full',
    name: 'Pontoon — Full Day',
    price: 'Call for rate',
    duration: '8 hours',
    capacity: 'Up to 10 guests',
    desc: 'A full day out on Williamstown Lake. Perfect for family outings, fishing, and swimming.',
    emoji: '⛴️',
  },
  {
    id: 'campsite',
    name: 'Lakeside Campsite',
    price: 'Call for rate',
    duration: 'Per night',
    capacity: 'Tent / RV',
    desc: 'Stay lakeside overnight. Wake up to the water and walk to the dock, bar, and grill.',
    emoji: '🏕️',
  },
];

// Announcements feed. Newest first. Add entries as things change.
export const updates = [
  {
    id: 'u3',
    date: '2026-06-01',
    title: 'Live Entertainment Every Friday & Saturday',
    body: 'Live music all season long at the Dockside Pizza & Pub. Come out to the lake for great food and a great time.',
    pinned: true,
  },
  {
    id: 'u2',
    date: '2026-05-15',
    title: 'Restaurant Reminder',
    body: 'Tumblers and outside drinks are not allowed at the restaurant. Empty can coolers / koozies are welcome. Thank you!',
    pinned: false,
  },
  {
    id: 'u1',
    date: '2026-05-01',
    title: 'No Boat Slips Available',
    body: 'We currently have no boat slips available. Pontoon rentals and campsites are open — book below!',
    pinned: false,
  },
];

export const amenities = [
  { icon: '⛽', label: 'Gas Service' },
  { icon: '🍕', label: 'Dockside Pizza & Pub' },
  { icon: '🎸', label: 'Live Music' },
  { icon: '⛴️', label: 'Pontoon Rentals' },
  { icon: '🏕️', label: 'Campsites' },
  { icon: '🎣', label: 'Fishing' },
];

export const hours = [
  { day: 'Mon – Thu', time: '10:00 AM – 8:00 PM' },
  { day: 'Fri – Sat', time: '10:00 AM – 10:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 8:00 PM' },
];
