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
    cover: img('cover-shop-product.webp'),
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
    cover: img('cover-mail-inbox.webp'),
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
    cover: img('cover-maps-place.webp'),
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
    cover: img('cover-stream-title.webp'),
    problem: 'Title pages push the trailer, but most visits are people coming back to keep watching. "Where was I?" and "is this for me?" both take digging.',
    moves: [
      ['Resume-first', 'The main button shows the exact episode and time left, with a progress bar.'],
      ['Why you’ll like it', 'Short reasons drawn from your history instead of a generic match score.'],
      ['Episodes with progress', 'Season pills, watched progress per episode and one-tap downloads.'],
      ['Art-driven theming', 'The page takes its colour from the key art for an immersive, cinematic feel.'],
    ],
    guide: 'My streaming concept: resume-first, with reasons you’ll like the show. Try switching seasons!',
  },
];

export const DESIGN_BY_SLUG: Record<string, DesignWork> = Object.fromEntries(DESIGNS.map((d) => [d.slug, d]));
