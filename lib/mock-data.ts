import type {
  Destination,
  EssentialProduct,
  MapPin,
  Post,
  QuizQuestion,
  Trip,
  User,
  VacationPackage,
} from './types'

const img = (w: number, h: number, q: string) =>
  `/placeholder.svg?height=${h}&width=${w}&query=${encodeURIComponent(q)}`

export const currentUser: User = {
  id: 'me',
  name: 'You',
  handle: 'you',
  avatar: img(80, 80, 'traveler profile avatar'),
}

export const users: User[] = [
  { id: 'u1', name: 'Maya Rivera', handle: 'mayaroams', avatar: img(80, 80, 'woman traveler avatar') },
  { id: 'u2', name: 'Theo Park', handle: 'theowanders', avatar: img(80, 80, 'man traveler avatar') },
  { id: 'u3', name: 'Lina Osei', handle: 'linaontour', avatar: img(80, 80, 'smiling traveler avatar') },
  { id: 'u4', name: 'Sam Holt', handle: 'samseesworld', avatar: img(80, 80, 'backpacker avatar') },
]

const now = Date.now()
const min = 60 * 1000

export const seedPosts: Post[] = [
  {
    id: 'p1',
    author: users[0],
    photo: img(800, 800, 'golden hour street in Lisbon Portugal'),
    caption: 'Caught the light just right in Alfama',
    location: 'Lisbon, Portugal',
    createdAt: now - 12 * min,
    lateBy: 4,
    reactions: { fire: 5, heart: 9 },
    myReaction: null,
    comments: [
      { id: 'c1', author: users[1], text: 'this is unreal', createdAt: now - 9 * min },
    ],
  },
  {
    id: 'p2',
    author: users[1],
    photo: img(800, 800, 'ramen bowl in Tokyo night market'),
    caption: 'Midnight ramen run',
    location: 'Tokyo, Japan',
    createdAt: now - 48 * min,
    lateBy: 0,
    reactions: { heart: 12, drool: 7 },
    myReaction: null,
    comments: [],
  },
  {
    id: 'p3',
    author: users[2],
    photo: img(800, 800, 'turquoise coastline in Greece'),
    caption: 'No filter needed here',
    location: 'Milos, Greece',
    createdAt: now - 120 * min,
    lateBy: 22,
    reactions: { fire: 3, heart: 6 },
    myReaction: null,
    comments: [],
  },
]

export const seedPins: MapPin[] = [
  {
    id: 'pin1',
    lng: -9.1393,
    lat: 38.7223,
    title: 'Miradouro de Santa Luzia',
    note: 'Best sunset view in Lisbon',
    category: 'Viewpoint',
    skin: { icon: 'camera', color: '#e8417a' },
    createdAt: now - 200 * min,
  },
  {
    id: 'pin2',
    lng: 139.6917,
    lat: 35.6895,
    title: 'Shibuya ramen alley',
    note: 'Tiny counter, huge flavor',
    category: 'Food',
    skin: { icon: 'utensils', color: '#f4c01f' },
    createdAt: now - 180 * min,
  },
  {
    id: 'pin3',
    lng: 24.4239,
    lat: 36.7402,
    title: 'Sarakiniko Beach',
    note: 'Moon-like white rocks',
    category: 'Beach',
    skin: { icon: 'waves', color: '#e8417a' },
    createdAt: now - 60 * min,
  },
]

export const seedTrips: Trip[] = [
  {
    id: 't1',
    destination: 'Lisbon',
    country: 'Portugal',
    startDate: isoIn(7),
    endDate: isoIn(12),
    notes: 'Pastéis de nata tour + day trip to Sintra',
    color: '#e8417a',
    createdAt: now,
  },
  {
    id: 't2',
    destination: 'Tokyo',
    country: 'Japan',
    startDate: isoIn(40),
    endDate: isoIn(50),
    notes: 'Cherry blossom season',
    color: '#f4c01f',
    createdAt: now,
  },
]

function isoIn(days: number) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export const essentials: EssentialProduct[] = [
  {
    id: 'e1',
    name: 'No Name Carry-On',
    description: 'Featherlight 40L carry-on with a built-in laundry pocket.',
    price: 189,
    image: img(600, 600, 'pink travel carry on suitcase'),
    category: 'Bags',
  },
  {
    id: 'e2',
    name: 'Roam Packing Cubes',
    description: 'Set of 4 compression cubes in our signature pink + yellow.',
    price: 39,
    image: img(600, 600, 'colorful packing cubes set'),
    category: 'Organization',
  },
  {
    id: 'e3',
    name: 'Everywhere Adapter',
    description: 'One plug, 150+ countries, two USB-C ports.',
    price: 34,
    image: img(600, 600, 'universal travel power adapter'),
    category: 'Tech',
  },
  {
    id: 'e4',
    name: 'Sunchaser Neck Pillow',
    description: 'Memory foam pillow that actually fits in your bag.',
    price: 29,
    image: img(600, 600, 'yellow travel neck pillow'),
    category: 'Comfort',
  },
  {
    id: 'e5',
    name: 'Pocket Rain Shell',
    description: 'Packs into its own pocket. Weighs almost nothing.',
    price: 79,
    image: img(600, 600, 'packable rain jacket'),
    category: 'Apparel',
  },
  {
    id: 'e6',
    name: 'Trail Water Bottle',
    description: 'Insulated 750ml bottle that keeps cold for 24h.',
    price: 32,
    image: img(600, 600, 'insulated water bottle'),
    category: 'Gear',
  },
]

export const packages: VacationPackage[] = [
  {
    id: 'v1',
    title: 'Lisbon & the Algarve Coast',
    destination: 'Lisbon',
    country: 'Portugal',
    image: img(600, 400, 'Lisbon tram and coastline'),
    nights: 6,
    price: 1450,
    rating: 4.8,
    includes: ['Flights', 'Boutique hotel', 'Sintra day trip', 'Food tour'],
  },
  {
    id: 'v2',
    title: 'Tokyo Neon Nights',
    destination: 'Tokyo',
    country: 'Japan',
    image: img(600, 400, 'Tokyo skyline at night neon'),
    nights: 8,
    price: 2600,
    rating: 4.9,
    includes: ['Flights', 'City hotel', 'JR rail pass', 'Sushi workshop'],
  },
  {
    id: 'v3',
    title: 'Greek Island Hopper',
    destination: 'Cyclades',
    country: 'Greece',
    image: img(600, 400, 'white Greek island village blue sea'),
    nights: 7,
    price: 1890,
    rating: 4.7,
    includes: ['Ferries', 'Sea-view stays', 'Catamaran day', 'Breakfast'],
  },
  {
    id: 'v4',
    title: 'Patagonia Trek Escape',
    destination: 'Torres del Paine',
    country: 'Chile',
    image: img(600, 400, 'Patagonia mountains hiking trail'),
    nights: 9,
    price: 3100,
    rating: 4.9,
    includes: ['Flights', 'Eco lodge', 'Guided treks', 'All meals'],
  },
]

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Your ideal first day in a new city is...',
    answers: [
      { text: 'Getting lost in the backstreets', persona: 'wanderer' },
      { text: 'A jam-packed sightseeing list', persona: 'planner' },
      { text: 'Finding the best local food', persona: 'foodie' },
      { text: 'A hike with a view', persona: 'adventurer' },
    ],
  },
  {
    id: 'q2',
    question: 'Pick a souvenir:',
    answers: [
      { text: 'A photo I took at sunrise', persona: 'wanderer' },
      { text: 'A detailed travel journal', persona: 'planner' },
      { text: 'Local spices and snacks', persona: 'foodie' },
      { text: 'A trail map with my route', persona: 'adventurer' },
    ],
  },
  {
    id: 'q3',
    question: 'Your dream stay is...',
    answers: [
      { text: 'A quirky guesthouse', persona: 'wanderer' },
      { text: 'A well-reviewed central hotel', persona: 'planner' },
      { text: 'A place above a great restaurant', persona: 'foodie' },
      { text: 'A cabin off the grid', persona: 'adventurer' },
    ],
  },
  {
    id: 'q4',
    question: 'How do you pack?',
    answers: [
      { text: 'Throw it in, figure it out', persona: 'wanderer' },
      { text: 'Checklist, color-coded', persona: 'planner' },
      { text: 'Room for things I bring home', persona: 'foodie' },
      { text: 'Boots, layers, and a headlamp', persona: 'adventurer' },
    ],
  },
]

export const personas: Record<
  string,
  { title: string; blurb: string; emoji: string }
> = {
  wanderer: {
    title: 'The Wanderer',
    blurb: 'You travel by feel. No plan is the best plan, and the detour is the destination.',
    emoji: '🧭',
  },
  planner: {
    title: 'The Planner',
    blurb: 'Spreadsheets are your love language. You see more because you prepare more.',
    emoji: '🗂️',
  },
  foodie: {
    title: 'The Foodie',
    blurb: 'You map cities by their markets and remember trips by what you ate.',
    emoji: '🍜',
  },
  adventurer: {
    title: 'The Adventurer',
    blurb: 'If it has an elevation gain, you are in. The harder the trail, the better the story.',
    emoji: '⛰️',
  },
}

export const destinations: Destination[] = [
  { id: 'd1', city: 'Lisbon', country: 'Portugal', language: 'Portuguese', flag: '🇵🇹', image: img(400, 300, 'Lisbon colorful buildings') },
  { id: 'd2', city: 'Tokyo', country: 'Japan', language: 'Japanese', flag: '🇯🇵', image: img(400, 300, 'Tokyo street') },
  { id: 'd3', city: 'Mexico City', country: 'Mexico', language: 'Spanish', flag: '🇲🇽', image: img(400, 300, 'Mexico City plaza') },
  { id: 'd4', city: 'Paris', country: 'France', language: 'French', flag: '🇫🇷', image: img(400, 300, 'Paris street cafe') },
  { id: 'd5', city: 'Rome', country: 'Italy', language: 'Italian', flag: '🇮🇹', image: img(400, 300, 'Rome ancient street') },
  { id: 'd6', city: 'Berlin', country: 'Germany', language: 'German', flag: '🇩🇪', image: img(400, 300, 'Berlin city street') },
]

export const reactionEmojis: Record<string, string> = {
  fire: '🔥',
  heart: '❤️',
  drool: '🤤',
  wow: '😮',
}

// Pin skin registry — icon keys map to lucide icons (resolved in the map UI)
export const PIN_ICONS: { key: string; label: string }[] = [
  { key: 'map-pin', label: 'Pin' },
  { key: 'camera', label: 'Photo spot' },
  { key: 'utensils', label: 'Food' },
  { key: 'waves', label: 'Beach' },
  { key: 'mountain', label: 'Hike' },
  { key: 'bed', label: 'Stay' },
  { key: 'coffee', label: 'Cafe' },
  { key: 'star', label: 'Favorite' },
]

export const PIN_COLORS: { value: string; label: string }[] = [
  { value: '#e8417a', label: 'Pink' },
  { value: '#f4c01f', label: 'Yellow' },
  { value: '#ef6c3b', label: 'Coral' },
  { value: '#3aa6a0', label: 'Teal' },
  { value: '#6c5ce7', label: 'Indigo' },
  { value: '#2d2d44', label: 'Ink' },
]

// Mapbox style "skins" the user can switch between
export const MAP_STYLES: { id: string; label: string; url: string }[] = [
  { id: 'streets', label: 'Streets', url: 'mapbox://styles/mapbox/streets-v12' },
  { id: 'outdoors', label: 'Outdoors', url: 'mapbox://styles/mapbox/outdoors-v12' },
  { id: 'light', label: 'Light', url: 'mapbox://styles/mapbox/light-v11' },
  { id: 'dark', label: 'Dark', url: 'mapbox://styles/mapbox/dark-v11' },
  { id: 'satellite', label: 'Satellite', url: 'mapbox://styles/mapbox/satellite-streets-v12' },
]
