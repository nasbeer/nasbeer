// Concept redesigns shown under "Design Works". Unofficial: not affiliated with the brands named.
// All product, place, show and people names are fictional; imagery was generated with Higgsfield.

export interface DesignWork {
  slug: string;
  app: string; // the product being reimagined
  title: string;
  kicker: string;
  hue: number;
  dark: boolean;
  cover: string; // screenshot of the concept
  screens?: string[]; // named screens inside the prototype (switcher on the concept page)
  problem: string;
  moves: [string, string][];
  guide: string;
}

const img = (f: string) => `${import.meta.env.BASE_URL}images/design/${f}`;

export const DESIGNS: DesignWork[] = [
  {
    slug: 'shop-product',
    app: 'Amazon',
    title: 'Product details, decision-first',
    kicker: 'E-commerce · Product page',
    hue: 32,
    dark: false,
    cover: img('cover-shop-product.v2.webp'),
    problem: 'Product pages bury the buying decision under long scrolls of specs and thousands of raw reviews. Price, delivery date and "is it any good?" live in three different places.',
    moves: [
      ['Decision above the fold', 'Price with a live deal timer, the exact delivery day and the review verdict all sit in the first screen.'],
      ['AI review summary', 'Pros and cons with sentiment bars replace a wall of reviews. Tap through only if you want the detail.'],
      ['Colour restyles the page', 'Picking a colour swaps the photo and re-tints the whole page, so you see it in context.'],
      ['One-thumb buying', 'A sticky bar with quantity, Add to cart (with a confirmation animation) and Buy now.'],
    ],
    guide: 'My product page concept: price, delivery and an AI review verdict all above the fold. Try the colour swatches!',
  },
  {
    slug: 'mail-inbox',
    app: 'Gmail',
    title: 'An inbox that triages for you',
    kicker: 'Productivity · Email',
    hue: 215,
    dark: false,
    cover: img('cover-mail-inbox.v2.webp'),
    problem: 'Every email looks equally urgent. Security alerts sit next to newsletters, and the next action (reply, track, add to calendar) is always one tap too deep.',
    moves: [
      ['Daily AI brief', 'A summary card counts what needs you today; its chips filter the inbox in one tap.'],
      ['Actions in the list', 'Smart chips on each row — Track package, Add to calendar, Review sign-in — so most emails never need opening.'],
      ['Swipe to Done', 'Drag a row left to mark it done; Priority, Others and Done lanes keep the inbox at zero.'],
      ['AI compose', 'A single floating Write button that drafts from a one-line intent.'],
    ],
    guide: 'My inbox concept: an AI brief, action chips on every email, and swipe-to-done. Drag a row to the left!',
  },
  {
    slug: 'maps-place',
    app: 'Google Maps',
    title: 'Should I go now?',
    kicker: 'Navigation · Place details',
    hue: 145,
    dark: false,
    cover: img('cover-maps-place.v2.webp'),
    problem: 'Place pages answer "what is this place?" but not "should I go now, and how?". Busyness, travel options and accessibility are scattered across tabs.',
    moves: [
      ['Map stays in view', 'A draggable bottom sheet keeps the route visible while you read the details.'],
      ['Compare every mode at once', 'Drive, transit, walk and bike ETAs on one row; picking one restyles the route on the map.'],
      ['Live busyness + best time', 'A live crowd chart with an AI tip for the quietest time to visit.'],
      ['Good to know, upfront', 'Accessibility, amenities and entry info as chips, plus what reviewers mention most.'],
    ],
    guide: 'My maps concept: compare every travel mode in one row and see the best time to visit. Tap a travel mode!',
  },
  {
    slug: 'stream-title',
    app: 'Netflix',
    title: 'Resume-first title page',
    kicker: 'Streaming · Title details',
    hue: 330,
    dark: true,
    cover: img('cover-stream-title.v2.webp'),
    problem: 'Title pages push the trailer, but most visits are people coming back to keep watching. "Where was I?" and "is this for me?" both take digging.',
    moves: [
      ['Resume-first', 'The main button shows the exact episode and time left, with a progress bar.'],
      ['Why you’ll like it', 'Short reasons drawn from your history instead of a generic match score.'],
      ['Episodes with progress', 'Season pills, watched progress per episode and one-tap downloads.'],
      ['Art-driven theming', 'The page takes its colour from the key art for an immersive, cinematic feel.'],
    ],
    guide: 'My streaming concept: resume-first, with reasons you’ll like the show. Try switching seasons!',
  },
  {
    slug: 'ev-companion',
    app: 'Tata iRA.ev',
    title: 'An EV companion, not a remote',
    kicker: 'Connected car · Home, charging, climate',
    hue: 165,
    dark: true,
    cover: img('cover-ev-companion.v2.webp'),
    screens: ['Home', 'Charging', 'Climate'],
    problem: 'Connected-car apps feel like a TV remote: an odometer, a row of buttons and a battery bar. Drivers really want to know "can I make it?", "will it be ready?" and "is it comfortable?".',
    moves: [
      ['Range you can read', 'A range ring leads with kilometres, with the charge plan and efficiency right next to it.'],
      ['Hold to unlock', 'Lock and unlock need a short press-and-hold with a progress ring, so pocket taps never open the car.'],
      ['Charging that plans itself', 'Set a limit with a slider, charge on the off-peak tariff to be ready by departure, and see nearby chargers with live availability.'],
      ['Climate as a dial', 'A temperature dial that glows warm or cool, fan level, seat cooling or warming, and a 10-minute pre-cool with a countdown.'],
    ],
    guide: 'My EV app concept: a range ring, hold-to-unlock, and climate as a dial. Try the Charging and Climate screens!',
  },
  {
    slug: 'music-home',
    app: 'YouTube Music',
    title: 'A feed that fits the moment',
    kicker: 'Streaming · Home & now playing',
    hue: 280,
    dark: true,
    cover: img('cover-music-home.v2.webp'),
    screens: ['Home', 'Now playing'],
    problem: 'Music homes are walls of thumbnails with text baked into the art, and now-playing hides lyrics and the queue behind extra taps.',
    moves: [
      ['One clear "play now"', 'A hero card picks a mix for the moment; the mood chips re-plan it instantly.'],
      ['Readable lists', 'Clean titles and artists next to the art instead of text burned into thumbnails.'],
      ['The page takes the song’s colour', 'The background tints to the current track, from the mini-player to the full screen.'],
      ['Lyrics and queue in reach', 'Synced lyrics highlight as the song plays; Up next and Related are one tap away.'],
    ],
    guide: 'My music concept: a mood-aware home and a now-playing screen with synced lyrics. Hit play!',
  },
  {
    slug: 'food-delivery',
    app: 'Swiggy',
    title: 'Dinner in three taps',
    kicker: 'Food delivery · Home & restaurant',
    hue: 22,
    dark: false,
    cover: img('cover-food-delivery.v2.webp'),
    screens: ['Home', 'Restaurant'],
    problem: 'Food apps open with banners and offers, while what most people want at 8 PM is "the thing I usually order", fast.',
    moves: [
      ['Reorder, predicted', 'An AI card suggests last Friday’s order at dinner time, with a one-tap Reorder.'],
      ['Clean mode switch', 'Food, Instamart and Dineout as one segmented control, with each one’s promise (30 min, 14 min).'],
      ['Menus that filter', 'Veg only, Bestseller and Spicy filters, clear veg markers, and ADD that turns into a stepper.'],
      ['A cart that coaches', 'A sticky cart bar shows the total and how much more unlocks free delivery.'],
    ],
    guide: 'My food delivery concept: an AI reorder card and a menu with a cart that coaches you to free delivery. Add a few dishes!',
  },
  {
    slug: 'travel-flights',
    app: 'MakeMyTrip',
    title: 'A trip planner shaped like a boarding pass',
    kicker: 'Travel · Home, flights & seats',
    hue: 40,
    dark: false,
    cover: img('cover-travel-flights.v2.webp'),
    screens: ['Home', 'Flights', 'Seats'],
    problem: 'Travel apps open with a grid of a dozen services and banner ads, then make you compare dates, fares and two separate flights by hand. Booking a round trip for a family takes far too many screens.',
    moves: [
      ['The search is the ticket', 'A boarding-pass card with big airport codes, swap, travellers and cabin, so the whole query is visible and editable in one place.'],
      ['Price insight before you search', 'A fare calendar drawn as a price chart, plus a plain-language hint when fares are below usual.'],
      ['Round trip in one flow', 'Departure and return tabs: pick an outbound ticket and it moves you to returns. Filters for non-stop, mornings and budget.'],
      ['Fares and seats without surprises', 'Fare plans side by side with what\u2019s included, a seat map for every traveller, and a running total for the whole group.'],
    ],
    guide: 'My travel concept: the search is a boarding pass, and you book a whole round trip, fares and seats in one flow. Try it!',
  },
];

export const DESIGN_BY_SLUG: Record<string, DesignWork> = Object.fromEntries(DESIGNS.map((d) => [d.slug, d]));
