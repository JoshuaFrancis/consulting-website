export interface CaseReport {
  /** Overrides the section subtitle (defaults to the PageSpeed wording). */
  subtitle?: string;
  /** Suffix on the gauge numbers, e.g. "%". Defaults to none. */
  gaugeUnit?: string;
  /** The word in the bar badge, e.g. "fewer". Defaults to "faster". */
  improvementWord?: string;
  /** Lighthouse-style 0-100 score dials that animate before → after. */
  gauges: { label: string; before: number; after: number }[];
  /** Before/after metrics shown as shrinking bars (lower is better). */
  bars: { label: string; before: number; after: number; unit: string }[];
}

/**
 * The approach narrative is an ordered list of blocks so visuals can sit inline,
 * exactly where the text discusses them. Image paths point to /public; an empty
 * or missing path renders a labelled placeholder so it still looks intentional.
 */
export type ApproachBlock =
  | { kind: "heading"; label: string }
  | { kind: "text"; text: string }
  | { kind: "list"; ordered?: boolean; label?: string; items: string[] }
  | { kind: "image"; src?: string; caption?: string; wide?: boolean; contain?: boolean; gradient?: boolean }
  | { kind: "beforeAfter"; title?: string; before?: string; after?: string }
  | { kind: "video"; src: string; poster?: string; caption?: string };

export interface CaseStudy {
  slug: string;
  /** Not ready to show: left out of the listing, next-project links and sitemap, and 404s in production. */
  draft?: boolean;
  /** Show the whole hero cover (letterboxed on black) instead of cropping it to fill the panel. For wide slides with text. */
  coverContain?: boolean;
  title: string;
  /** Shorter title for the collage/grid card, where a long title clips. Falls back to `title`. */
  cardTitle?: string;
  summary: string;
  categories: string[];
  client: string;
  timeline: string;
  /** ISO date (e.g. "2026-06-01") the project launched. Feeds Article datePublished when set. */
  datePublished?: string;
  challenge: string | string[];
  /** Skimmable challenge narrative (headings, text, lists). Falls back to `challenge`. */
  challengeBlocks?: ApproachBlock[];
  approach: string | string[];
  results: { metric: string; description: string }[];
  /** Show `results` only in the hero strip, not again as cards further down. */
  resultsStripOnly?: boolean;
  /** Terse, dot-separated results shown as chips under the headline. */
  resultsLine?: string;
  /** "The result" narrative: summary lead + skimmable breakdown lists. */
  resultBlocks?: ApproachBlock[];
  /** A pull-quote lifted from the narrative, shown as an editorial breaker. */
  pullQuote?: string;
  /** Optional animated performance report (the dramatic results chapter). */
  report?: CaseReport;
  /** Ordered approach narrative with visuals interleaved inline. Falls back to `approach`. */
  approachBlocks?: ApproachBlock[];
  testimonial?: { quote: string; author: string; role: string; image?: string; href?: string };
  /** The offer this case study is proof for — drives the closing push. */
  relatedOffer?: { slug: string; label: string };
  url?: string;
  image?: string;
  /** Editorial cover image for the case-studies collage (falls back to `image`). */
  cover?: string;
  /** One-line "about the client" for the hero meta band. Falls back to `client`. */
  clientBlurb?: string;
  /** One-line challenge summary for the hero meta band. Falls back to `challenge`. */
  challengeSummary?: string;
  /** One-line fix summary for the hero meta band. Falls back to `summary`. */
  solution?: string;
  /** Full-bleed film hero in place of the framed screenshot. Paths have no extension.
   *  `title` and `subtitle` are the short words over the film (the page title and summary stay for SEO). */
  fullHero?: { video: string; poster: string; posterMobile: string; title?: string; subtitle?: string };
  /** The client contact I worked with, shown as a credibility byline in the hero. */
  contact?: { name: string; role: string; image?: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "shiki-studios-acting-school",
    title:
      "How I Rebuilt the Website for a Toronto Acting School Whose Alumni Appear on Netflix, Prime Video, and Paramount+",
    cardTitle: "How I Rebuilt the Website for a Toronto Acting School",
    image: "/shiki-studios.jpg",
    cover: "/case-shiki-stage.png",
    url: "https://shikistudios.com",
    summary:
      "A premium rebuild for a Toronto on-camera acting school whose alumni appear on Netflix, Prime Video, and Paramount+. A demo-reel-led hero, instant Cal.com and Stripe booking on every service, and a build that scored a perfect 100 on desktop PageSpeed, up from 44.",
    categories: ["Website Design", "Web Development", "Conversion"],
    client: "Shiki Studios",
    timeline: "2026",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    clientBlurb:
      "A premium on-camera acting school in Toronto, founded by working actor Kayleigh Shikanai. Alumni have gone on to appear on Netflix, Prime Video, and Paramount+.",
    challengeSummary:
      "The website didn't match the calibre of the school. It undersold Shiki's track record, created friction between interest and booking, and gave Kayleigh no visibility into what her ad spend was doing.",
    solution:
      "A demo-reel-led rebuild with social proof up front, Cal.com and Stripe booking on every service, and full analytics, engineered for a perfect 100 PageSpeed score.",
    contact: {
      name: "Kayleigh Shikanai",
      role: "Founder, Shiki Studios",
      image: "/founder-kayleigh.webp",
    },
    challenge: [
      "Kayleigh Shikanai is a working actor and the founder of Shiki Studios, a premium on-camera acting school in Toronto whose alumni have gone on to appear on Netflix, Prime Video, and Paramount+. She had already built something special. My job was to give it a digital home that matched.",
      "Shiki Studios had a thriving school, a loyal community, and a genuinely impressive track record. The opportunity was to bring the website up to the same level as the work, to create an online presence that reflected the calibre of the school, communicated its results immediately, and made it effortless for an interested actor to take the next step.",
      "There were a few specific things I wanted the new site to do well. I wanted it to feel premium from the first second, the way the school itself does. I wanted to remove any friction between someone being interested and someone booking, so a prospective student could move forward the moment they were ready rather than waiting on a back-and-forth. And I wanted to give Kayleigh real visibility into her own marketing, a way to actually see what was working so that the money she puts into advertising could be spent with confidence rather than guesswork.",
      "That last point mattered more than it might sound. Like a lot of business owners, Kayleigh was investing in paid advertising without analytics in place to tell her where her traffic was coming from or what was converting. Giving her that clarity was one of the most valuable things I could do.",
    ],
    resultsLine:
      "100/100 desktop PageSpeed (up from 44) · 6× faster load · 97% less Total Blocking Time · mobile 43 → 83",
    challengeBlocks: [
      {
        kind: "text",
        text: "Kayleigh Shikanai is a working actor and the founder of Shiki Studios, a premium on-camera acting school in Toronto whose alumni have gone on to appear on Netflix, Prime Video, and Paramount+. She had already built something special. My job was to give it a digital home that matched.",
      },
      {
        kind: "text",
        text: "The school was thriving, with a loyal community and a genuinely impressive track record. The opportunity was to bring the website up to the same level as the work, so it reflected the calibre of the school, communicated its results immediately, and made it effortless for an interested actor to take the next step.",
      },
      { kind: "heading", label: "Website Goals" },
      {
        kind: "text",
        text: "I wanted the new site to do three things well:",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Feel premium from the first second, the way the school itself does.",
          "Remove the friction between interest and booking, so a prospective student could move forward the moment they were ready instead of waiting on back-and-forth.",
          "Give Kayleigh real visibility into her marketing, so the money she spends on advertising could be spent with confidence rather than guesswork.",
        ],
      },
      {
        kind: "text",
        text: "That last point mattered more than it sounds. Like a lot of business owners, Kayleigh was paying for ads without analytics to tell her where her traffic came from or what was converting. Giving her that clarity was one of the most valuable things I could do.",
      },
    ],
    approach: [
      "If there is one part of a website worth obsessing over, it is the hero, the first screen someone sees before they scroll. Research consistently shows that visitors form an impression of a site within the first few seconds, and a large share decide in that window whether they are going to keep exploring. You do not get a second chance at it. Whatever the hero communicates is, for most visitors, the entire first impression of the business. So the central question I asked was simple: in those first few seconds, what is the single most powerful thing I can show someone?",
      "For Shiki Studios, the answer was clear. The most persuasive thing about the school is the work it produces and the track record behind it, so I built the hero around exactly that. The new hero leads with a demo reel, the exact thing a student walks away with after taking the class. Rather than telling a visitor what they would get, I show them. Within the first second of landing on the site, a prospective actor is watching the precise outcome they are there for. That is far more convincing than any headline could be, because it is proof of the deliverable rather than a claim about it.",
      "Alongside that, I placed strong social proof directly in the hero, a deliberate strategic choice that came out of researching how other acting studios present themselves. A consistent pattern stood out. Many studios have genuinely impressive social proof, well-known actors who trained with them and major credits among their alumni, but it tends to live deep inside the site, several scrolls down or on a separate page. It is great material, but most visitors never get far enough to see it.",
      "I saw that as an opportunity. Shiki Studios has a real, recognizable track record, so I made sure that track record is one of the first things a visitor sees rather than something they have to go looking for. If the strongest thing about the school is its results, those results should be working on the visitor from the very first second. I then reinforced and expanded on the social proof further down the page, so the credibility the hero introduces gets backed up and deepened as someone keeps reading.",
      "The next focus was making it as easy as possible for someone to actually book once they were interested. For a service business, the window between someone deciding they want something and actually committing can be narrow, and every extra step in that window costs you people. I integrated Cal.com across every bookable service on the site: coaching sessions, self-tape bookings, demo reel shoots, career consultations, and studio rentals. Every service now has live calendar availability built right into the page. An interested actor can see real openings, pick their time, and confirm their booking in under a minute, without sending a single email.",
      "For the flagship five-week acting class, I integrated Stripe directly into the site with two clear payment paths: a $100 deposit to hold a seat, or full payment upfront for those who prefer. Payment now happens on the spot, at the point of decision, instead of becoming another thing to coordinate over email. The through line across all of it was the same: when someone decides they want to work with Shiki Studios, nothing should stand between that decision and the booking.",
      "I set up full analytics tracking through Google Analytics so that, for the first time, Kayleigh has complete visibility into her own site. Where her traffic is coming from, which services are getting the most attention, how visitors move through the pages, and where they convert. Every future marketing decision can now be made based on real data rather than guesswork, which means her advertising spend can be directed with far more confidence.",
      "Performance was treated as seriously as design. The site is built on Next.js with a server-side architecture engineered for speed. Assets are optimised, the hero video is compressed and served at the right resolution for each device, and the build is tuned specifically for fast loading on mobile, where most of the school's traffic lands.",
      "The improvement is dramatic and measurable. On desktop, the site now scores a perfect 100 on Google's PageSpeed performance benchmark, up from 44. The largest piece of content on the page loads in 0.6 seconds rather than 3.8, making it more than 6 times faster, an 84% reduction in load time. The overall Speed Index improved by 71%, and Total Blocking Time, the amount of time the page is frozen and unresponsive while it loads, dropped from 720 milliseconds to just 20, a 97% reduction. Best Practices and SEO both score 100 as well.",
      "The mobile gains were even larger, which matters because most visitors arrive on a phone and phones are where people abandon a slow page fastest. The mobile performance score nearly doubled, from 43 to 83. The main content now loads in 4.4 seconds instead of 15.4, roughly 3.5 times faster. And the Speed Index, which measures how quickly the page visibly fills in, went from 23.7 seconds to 2.2, making the new site close to 11 times faster to load on mobile, a reduction of more than 90%.",
      "Kayleigh now has a website that works as hard as she does. It reflects the premium school she has built, it shows prospective students the calibre of work they can expect within seconds of arriving, and it lets them book any service the moment they are ready. Behind the scenes, she finally has the data to understand what is working and to spend her marketing budget with real confidence. A school with alumni on Netflix and Paramount+ deserves a website that shows it. Now it has one.",
    ],
    results: [
      { metric: "+41%", description: "More actors enrolled after launch, on almost no marketing" },
      { metric: "100/100", description: "Desktop PageSpeed performance, up from 44" },
      { metric: "6× faster", description: "Largest content loads in 0.6s, down from 3.8s" },
      { metric: "43 → 83", description: "Mobile performance score, nearly doubled" },
    ],
    resultBlocks: [
      {
        kind: "text",
        text: "The improvement was dramatic and measurable, on both desktop and mobile. Faster load times, stronger SEO, and a site that finally showcases the calibre of Kayleigh's work while making it effortless to take the next step.",
      },
      {
        kind: "list",
        label: "Desktop",
        items: [
          "A perfect 100 on Google's PageSpeed performance benchmark, up from 44.",
          "84% faster load time, the largest content now appears in 0.6s instead of 3.8s.",
          "71% improvement in overall Speed Index.",
          "Total Blocking Time cut 97%, from 720ms to just 20ms.",
          "A perfect 100 on both Best Practices and SEO.",
        ],
      },
      {
        kind: "list",
        label: "Mobile",
        items: [
          "Performance score nearly doubled, from 43 to 83.",
          "Main content now loads in 4.4s instead of 15.4s, about 3.5× faster.",
          "Speed Index dropped from 23.7s to 2.2s, roughly 11× faster to visibly load.",
        ],
      },
    ],
    pullQuote:
      "If the strongest thing about the school is its results, those results should be working on the visitor from the very first second.",
    // Approach narrative with visuals inline. Drop screenshots into /public and
    // fill the empty `src` / `before` paths; until then they show clean placeholders.
    approachBlocks: [
      { kind: "heading", label: "Hero Section" },
      {
        kind: "text",
        text: "If one part of a website is worth obsessing over, it's the hero, the first screen before anyone scrolls. Visitors form an impression within seconds and decide in that window whether to keep exploring.",
      },
      {
        kind: "text",
        text: "So the question was simple: in those first few seconds, what's the single most powerful thing I could show someone on Shiki Studios' site?",
      },
      {
        kind: "text",
        text: "The answer was the work itself. The new hero leads with a demo reel, the exact thing a student walks away with after the class. Rather than telling a visitor what they'd get, I show them, the precise outcome they're there for, within the first second.",
      },
      {
        kind: "beforeAfter",
        title: "The hero, before and after",
        before: "/case-shiki-before.png",
        after: "/case-shiki-after.png",
      },
      {
        kind: "text",
        text: "I paired that with social proof placed directly in the hero, a choice that came out of studying how other acting studios present themselves. Many have impressive credentials, well-known actors and major credits, but bury them several scrolls down or on a separate page, where most visitors never see them.",
      },
      {
        kind: "text",
        text: "Shiki has a real, recognizable track record, so I led with it, then reinforced and expanded it further down the page.",
      },
      { kind: "heading", label: "Booking Page" },
      {
        kind: "text",
        text: "The next focus was making it as easy as possible to book once someone was interested. For a service business, the window between deciding and committing is narrow, and every extra step costs you people. I integrated Cal.com across every bookable service: coaching, self-tape sessions, demo reel shoots, career consultations, and studio rentals. An interested actor can see live availability, pick a time, and confirm in under a minute, without sending a single email.",
      },
      {
        kind: "text",
        text: "For the flagship five-week class, I integrated Stripe directly into the site with two clear paths: a $100 deposit to hold a seat, or full payment upfront. Payment now happens at the point of decision instead of becoming another thing to coordinate over email. The through line was the same throughout: when someone decides they want to work with Shiki Studios, nothing should stand between that decision and the booking.",
      },
      { kind: "heading", label: "Analytics" },
      {
        kind: "text",
        text: "I set up full Google Analytics tracking so that, for the first time, Kayleigh can see where her traffic comes from, which services get the most attention, how visitors move through the site, and where they convert. Every marketing decision can now be made on real data, which means her ad spend can be directed with far more confidence.",
      },
      { kind: "heading", label: "Performance" },
      {
        kind: "text",
        text: "Performance was treated as seriously as design. The site is built on Next.js with a server-side architecture engineered for speed: optimised assets, a compressed hero video served at the right resolution per device, and a build tuned for fast loading on mobile, where most of the school's traffic lands.",
      },
    ],
    report: {
      gauges: [
        { label: "Desktop PageSpeed", before: 44, after: 100 },
        { label: "Mobile PageSpeed", before: 43, after: 83 },
      ],
      bars: [
        { label: "Largest Contentful Paint", before: 3.8, after: 0.6, unit: "s" },
        { label: "Total Blocking Time", before: 720, after: 20, unit: "ms" },
        { label: "Mobile Speed Index", before: 23.7, after: 2.2, unit: "s" },
      ],
    },
  },
  {
    slug: "splash-inn-dive-resort",
    title:
      "Rebuilding the Website for Roatán's #1 Rated Dive Resort, Trilingual and Measured Line by Line",
    cardTitle: "Rebuilding the Website for Roatán's #1 Rated Dive Resort",
    image: "/case-splashinn-home-after.png",
    cover: "/case-splashinn-cover.jpg",
    url: "https://roatansplashinn.com",
    summary:
      "Roatán's #1 rated dive resort on TripAdvisor was selling $1,000 to $1,600 packages off a decade-old WordPress site that had quietly fallen behind the business: rates locked inside JPEGs, no structured data, and pages out of sync across its three languages. I rebuilt it as 232 pages across three languages on Next.js, recovered the content search engines couldn't read, and measured every result, including the ones that didn't flatter the new site.",
    categories: ["Website Design", "Branding", "Web Development", "SEO"],
    client: "Splash Inn Dive Resort",
    timeline: "2026",
    datePublished: "2026-08-05",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    clientBlurb:
      "The #1 rated dive resort in Roatán on TripAdvisor: a family-run, 25-room boutique hotel and five-star dive centre on the waterfront in West End, Honduras. Its guests fly in from North America and Europe and book $1,000 to $1,600 packages weeks in advance, almost entirely on the strength of the website.",
    challengeSummary:
      "A decade-old WordPress site was the top of the funnel for a business whose products cost over $1,000 a person, but it had aged out: end-of-life software, rates locked inside images, and pages out of sync across its three languages.",
    solution:
      "A trilingual Next.js rebuild: 232 pages, every rate recovered into structured data, one clean URL per room in every language, and a full accessibility and privacy pass.",
    contact: {
      name: "Rafa",
      role: "Owner, Splash Inn Dive Resort",
    },
    challenge: [
      "For a resort like Splash Inn, the website is where the sale is won or lost. Guests commit to a $1,000 to $1,600 package weeks before they ever arrive, almost entirely on what they find online. So a site that undersells the experience quietly costs bookings and caps the prices a five-star operation should be able to charge, and the old site was doing exactly that.",
      "It simply hadn't kept pace with the business. It was slow to load, hard for Google to make sense of, and easy to mistake for a lesser resort. Underneath, it had run on the same decade-old WordPress install for years, still on PHP 7.4, which stopped receiving security patches in 2022, and had gathered the layers a busy site collects over a decade: 17 render-blocking stylesheets and 10 blocking scripts loading before anything appeared, and two of nearly everything, two WhatsApp buttons and two booking widgets from different plugins and vendors.",
      "The bigger issues weren't visible to a guest at all, but they were obvious to a search engine: no structured data anywhere, almost no image alt text, most pages missing a meta description, and every package rate baked into a JPEG that search engines and screen readers couldn't read.",
      "The site had also drifted out of sync across its own three languages. And when Google shut off Universal Analytics in 2023, its analytics went dark, leaving three years with no data to work from.",
    ],
    resultsLine:
      "0 → 100% structured data · 1 → 100% image alt text · 39 → 100% meta descriptions · every legacy URL preserved · 232 pages in three languages",
    challengeBlocks: [
      {
        kind: "text",
        text: "For a resort like Splash Inn, the website is where the sale is won or lost. Guests commit to a $1,000 to $1,600 package weeks before they ever arrive, almost entirely on what they find online. So a site that undersells the experience doesn't just look dated, it quietly costs bookings and caps the prices a five-star operation should be able to charge. The old site was doing exactly that.",
      },
      {
        kind: "text",
        text: "It simply hadn't kept pace with the business. It was slow to load, hard for Google to make sense of, and easy to mistake for a lesser resort, the opposite of the first impression a five-star operation needs. Underneath, it had run on the same decade-old WordPress install for years, still on PHP 7.4, which stopped receiving security patches in 2022, and had gathered the layers a busy site collects over a decade: 17 render-blocking stylesheets and 10 blocking scripts loading before anything appeared, and two of nearly everything, two WhatsApp buttons and two booking widgets from different plugins and vendors.",
      },
      { kind: "heading", label: "What a Search Engine Saw" },
      {
        kind: "text",
        text: "The bigger issues weren't visible to a guest at all, but they were obvious to Google:",
      },
      {
        kind: "list",
        items: [
          "Every price was a picture. The all-inclusive rates, all four occupancy tiers, lived inside a single image file. Google can't read text inside an image, a screen reader can't announce it to a guest who's blind, and a prospective guest can't copy a number into an email to ask about it. The most important thing on the site, what it costs, was effectively invisible.",
          "Nothing labelled the pages. Search engines look for labelled facts, this is a hotel, this is a room, it costs this much, this page is a diving course, and the old site carried that on 0% of its pages. To Google it was an unlabelled wall of text, with no way to know it was a resort with rooms and prices worth showing off in search.",
          "The photography couldn't be found. Alt text is the short description attached to a photo that tells Google, and a blind visitor's screen reader, what the image shows. Only 1% of pages had it, so a dive resort's single strongest asset, its reef and room photography, was invisible to image search.",
          "Google was writing their pitch for them. The one-line summary under a search result is a page's only chance to sell itself before a click. 61% of pages had none, so Google used whatever text it found first, rarely the words anyone would have chosen.",
        ],
      },
      { kind: "heading", label: "One Business, Three Disconnected Languages" },
      {
        kind: "text",
        text: "The same room had three unrelated addresses in English, Spanish, and French, with nothing connecting them, so Google had no way to know they were translations, and no reason to serve the Spanish page to a Spanish-speaking searcher. And when Google shut off Universal Analytics in 2023, the site's analytics went dark, leaving three years with no data to work from.",
      },
    ],
    approach: [
      "In hospitality, the experience on the ground makes or breaks a vacation, and booking a room means trusting a stranger with your time off. So the site had to make a visitor feel the place and trust that booking here meant a great trip. I rebuilt it around full-scale, immersive photography of the rooms and setting, in place of the old site's small, cramped images, working with the client to put their strongest assets front and centre.",
      "I rebuilt the site from the ground up on Next.js with React Server Components, TypeScript, and Tailwind: 232 pages, 73 in each of the three languages, served from Vercel instead of an aging WordPress host. On the homepage, 17 render-blocking stylesheets became 1, and 10 blocking scripts became 1.",
      "The three languages were made first-class rather than a translation plugin. Every page in every language is a real static page under a shared path, so the English, Spanish, and French versions of a room live at the same address. That single decision is what makes hreflang meaningful, and it is the biggest search improvement in the project.",
      "Every rate was transcribed out of the JPEGs into structured data and rendered as real, readable text with Product and Offer schema. Non-diver companion rates were published for the first time, along with an entire upgrade price list that had never appeared on the site in any form.",
      "Every one of the old site's 181 links was mapped to a live page on the new one, with none left behind. The site got a full accessibility and privacy pass, and GA4 was wired in behind a consent gate, the first working analytics in three years.",
    ],
    results: [
      {
        metric: "0 → 100%",
        description: "Pages with structured data, from none to every page",
      },
      {
        metric: "1 → 100%",
        description: "Images with alt text, from almost none to all",
      },
      {
        metric: "181 URLs",
        description: "Every link from the old site preserved, none broken",
      },
      {
        metric: "232 pages",
        description: "Built across English, Spanish, and French",
      },
    ],
    resultBlocks: [
      {
        kind: "text",
        text: "Every problem from the challenge now has a number against it. The invisible prices, the unlabelled pages, the buried photography, the slow load, each was measured on the live old site the same day, then again on the new one, so the before-and-after below is like-for-like rather than a guess.",
      },
      {
        kind: "list",
        label: "Foundation",
        items: [
          "Structured data: 0% → 100% of pages, valid JSON-LD across Resort, HotelRoom, Course, Product, Restaurant, and FAQ types.",
          "Image alt text: 1% → 100% of pages.",
          "Meta descriptions: 39% → 100%, all unique.",
          "hreflang: 44% → 100%, with x-default.",
          "Render-blocking resources: 17 stylesheets → 1, and 10 scripts → 1.",
          "Third-party origins: 22 → 7, with no trackers among the seven.",
        ],
      },
      {
        kind: "list",
        label: "Content & Structure",
        items: [
          "Median words per page: 162 → 335. Pages under 200 words: 95 → 9.",
          "All 181 of the old site's links still resolve, with no broken links.",
          "Spanish pages 28 → 73, French 23 → 73, each a full mirror of the English site.",
          "Reader-mode linearisation issues: 357 → 80.",
        ],
      },
      {
        kind: "list",
        label: "Reported honestly, including against us",
        items: [
          "The new HTML document is larger, 244 KB vs 70 KB. That is the React Server Components payload inlined: one bigger document against a smaller one that then blocked on 27 more files across 22 hosts. A real trade, stated rather than hidden.",
          "Small tap targets on the homepage went from 7 to 18, the language switcher and carousel controls are compact by design. That metric goes against the new site, so it belongs in the record.",
          "There is no before-and-after traffic data, and won't be for months: there was no Search Console property and analytics had been dead since 2023. Any launch-day traffic claim would be invented. What this rebuild delivered is the measurement baseline that never existed.",
        ],
      },
    ],
    approachBlocks: [
      { kind: "heading", label: "Designing for the Experience" },
      {
        kind: "text",
        text: "A resort website has a harder job than most. Booking a room isn't buying something you can return, it's handing over your whole vacation, weeks ahead, on trust. In hospitality the experience on the ground is the entire product, and it can make a trip or break it. So when someone is deciding whether to book, they're really deciding whether to trust you with their time off. The site's job is to earn that trust before a single email, to make a visitor feel the place and come away thinking: if I book here, I'm going to have a great trip.",
      },
      {
        kind: "text",
        text: "That conviction shaped the biggest design decision on the project. The old site showed the resort in small, cramped images, its best assets shrunk down and easy to scroll past. I rebuilt it around full-scale, immersive photography, the water, the dock, the reef, and the rooms shown at the size they deserve, so the site feels less like a brochure and more like standing there. And I worked closely with the client to bring their strongest assets, the rooms and the setting, right to the front and early, where they do the most to turn a browser into a booking.",
      },
      {
        kind: "beforeAfter",
        title: "The homepage, before and after",
        before: "/case-splashinn-home-before.png",
        after: "/case-splashinn-home-after.png",
      },
      {
        kind: "beforeAfter",
        title: "The rooms: small thumbnails, then full-scale imagery",
        before: "/case-splashinn-rooms-before.png",
        after: "/case-splashinn-rooms-after.png",
      },
      { kind: "heading", label: "Brand & Logo" },
      {
        kind: "text",
        text: "The rebuild started with the brand itself. I designed the Splash Inn wordmark, a hand-worked script paired with a clean, spaced DIVE RESORT lockup, so the identity finally looked like the five-star operation behind it. It runs through the whole site and down into the favicon, rebuilt as crisp SVG so the mark holds up at every size.",
      },
      {
        kind: "image",
        src: "/case-splashinn-logo.png",
        caption: "The Splash Inn Dive Resort wordmark.",
        gradient: true,
        wide: true,
      },
      { kind: "heading", label: "Rebuilt for Speed and Scale" },
      {
        kind: "text",
        text: "With the look settled, I rebuilt the site from the ground up on Next.js with React Server Components, TypeScript, and Tailwind: 232 pages, 73 in each of the three languages, served from Vercel instead of an aging WordPress host. On the homepage, 17 render-blocking stylesheets became 1, and 10 blocking scripts became 1, so all that full-scale imagery still loads fast.",
      },
      { kind: "heading", label: "Trilingual By Design" },
      {
        kind: "text",
        text: "The three languages are first-class, not a translation plugin. Every page in every language is a real static page under a shared path, so the English, Spanish, and French versions of a room live at the same address. That single decision is what makes hreflang meaningful, and it is the biggest search improvement in the project: Google can finally tell the translations apart and serve the right one.",
      },
      {
        kind: "beforeAfter",
        title: "The Spanish homepage, before and after",
        before: "/case-splashinn-es-before.png",
        after: "/case-splashinn-es-after.png",
      },
      {
        kind: "text",
        text: "The Spanish site grew from 28 pages to 73, the French from 23 to 73, each now a full mirror of the 109-page English site rather than a thin afterthought.",
      },
      { kind: "heading", label: "Recovering Content Nobody Could Read" },
      {
        kind: "text",
        text: "Every rate was transcribed out of the JPEGs into structured data and rendered as real text with Product and Offer schema, all occupancy tiers, per package. Non-diver companion rates were published for the first time. An entire upgrade price list, standard-plus, ocean view, nitrox, night and shark dives, had never appeared on the site in any form.",
      },
      {
        kind: "beforeAfter",
        title: "The rates and packages page, before and after",
        before: "/case-splashinn-rates-before.png",
        after: "/case-splashinn-rates-after.png",
      },
      { kind: "heading", label: "Moving Without Breaking Anything" },
      {
        kind: "text",
        text: "The new site changed the address of nearly every page, so every one of the old site's 181 links was mapped to a live page on the new one, with none left behind. Nothing a guest had bookmarked, and nothing Google had already indexed, was lost in the move.",
      },
      { kind: "heading", label: "Accessibility & Privacy" },
      {
        kind: "text",
        text: "Skip links, one H1 per page, alt text on 100% of images, focus management, and all animation behind prefers-reduced-motion. Contrast was measured by compositing the actual pixels rather than eyeballed. Analytics is GA4, the first working measurement in three years, and it does not load at all until a visitor in the EEA, UK, or Switzerland consents, on a card where Accept and Decline are identical in size and weight.",
      },
    ],
    report: {
      subtitle:
        "Every number measured against the live old site on the same day.",
      gaugeUnit: "%",
      improvementWord: "fewer",
      gauges: [
        { label: "Structured data", before: 0, after: 100 },
        { label: "Image alt text", before: 1, after: 100 },
        { label: "Meta descriptions", before: 39, after: 100 },
        { label: "hreflang", before: 44, after: 100 },
      ],
      bars: [
        { label: "Render-blocking stylesheets", before: 17, after: 1, unit: "" },
        { label: "Render-blocking scripts", before: 10, after: 1, unit: "" },
        { label: "Third-party origins", before: 22, after: 7, unit: "" },
        { label: "Reader-mode issues", before: 357, after: 80, unit: "" },
      ],
    },
  },
  {
    slug: "ai-image-creation-course",
    coverContain: true,
    title:
      "From Manual Grind to a Repeatable AI Visual Workflow, in Three Weeks",
    image: "/Ai-Image-Course.jpg",
    summary:
      "Marketers, designers, and founders were losing hours to manual visual work, outsourcing it, waiting on designers, or fighting AI tools that gave them unusable results. I built a three-week workflow that took them from overwhelmed to producing production-quality visuals themselves, fast. It earned a perfect 100/100 rating, an 89 NPS, and a 74.5% completion rate.",
    categories: ["UX Design", "AI", "Course Design"],
    client: "Synthminds · on Uplimit",
    timeline: "May 2023",
    relatedOffer: { slug: "ai-workflow", label: "AI Workflow" },
    clientBlurb:
      "A three-week AI image-creation course built for Synthminds and delivered on Uplimit, aimed at marketers, designers, and founders who needed strong visuals fast.",
    challengeSummary:
      "Non-technical professionals were losing hours to manual visual work or fighting generative AI tools that gave them unusable results, with no repeatable process to follow.",
    solution:
      "A focused three-week workflow, refined cohort over cohort, taking participants from zero experience to producing production-quality visuals themselves.",
    challenge: [
      "Everyone I built this for had the same problem. Marketers, designers, and founders needed strong visuals, and creating them was slow, manual, and expensive. They were hiring it out, waiting on designers, or trying to do it themselves and losing hours they didn't have.",
      "Generative AI looked like the way out, but in 2023 it mostly wasn't delivering. Without a process, people got mangled hands, garbled text, and mediocre results, then gave up. The tools were never the problem. They had no repeatable way to use them with intention.",
      "So the gap wasn't a tool. It was a workflow: a structured path from \"I've never used this\" to \"I can produce the visuals my work needs, myself.\"",
    ],
    approach: [
      "I built that workflow as a focused three-week course, designed for the non-technical professional rather than the AI enthusiast. Every lesson had to earn its place by moving someone closer to producing usable visuals on their own.",
      "It built week over week: fundamentals and prompt engineering, then photorealism and design technique, then real professional output, decks, marketing assets, and visual narratives they could use immediately. To serve beginners and power users at once, I ran a dual track: DALL-E as the forgiving core, with optional Midjourney and Leonardo sessions for anyone ready to go further.",
      "And I treated it like a product, not a one-off. After each week I collected feedback and, between cohorts, rewrote what was unclear and added tutorials wherever people got stuck, so the workflow kept getting sharper at the exact points that slowed people down.",
      "The outcome was the relief they came for. Instead of outsourcing visuals or fighting the tools, participants left with a process they could run themselves, fast. It rated a perfect 100/100, earned an 89 NPS, and 74.5% of them finished, the number most online courses never hit.",
    ],
    results: [
      {
        metric: "100/100",
        description: "Perfect feedback score from course participants",
      },
      {
        metric: "89 NPS",
        description: "Net promoter score, a sign of strong advocacy",
      },
      {
        metric: "74.5%",
        description: "Completion rate, far above the online-course norm",
      },
    ],
    pullQuote:
      "They didn't need to become AI experts. They needed a repeatable process, and that's what I built.",
    testimonial: {
      quote:
        "Synthminds' expert instruction, guidance, and support were pivotal to me learning a vast world of AI-powered image generation techniques. I learned about color theory, camera lens effects, artistic styles, and so much more that absolutely blew me away. I feel like I truly haven't been leveraging these AI tools nearly enough, so I am incredibly thankful I took this course and got to learn from the industry's best on GenAI.",
      author: "Brian H. Hough",
      role: "Founder & Software Engineer",
    },
  },
  {
    slug: "roomlab-ai-interior-design",
    title: "RoomLab: AI-Powered Interior Design Platform",
    image: "/Roomlab.png",
    summary:
      "Took an idea from concept to live SaaS product. Built the AI pipeline, web app, payment system, and marketing site, then shipped it.",
    categories: ["AI Product Development", "UX/UI Design"],
    client: "Self-Initiated Product",
    timeline: "Ongoing",
    relatedOffer: { slug: "development", label: "Development" },
    clientBlurb:
      "A self-initiated AI interior-design SaaS product, taken from idea to a fully launched, paying product, solo.",
    challengeSummary:
      "Homeowners, designers, and real estate agents all needed fast, affordable room visualization, but existing tools were too expensive, too slow, or produced unrealistic results.",
    solution:
      "An end-to-end AI pipeline, web app, credit-based Stripe subscription, and marketing site, built and shipped solo, redesigning a room in under 30 seconds.",
    challenge:
      "Homeowners trying to visualize renovations face an expensive, slow process: hiring designers for concept mockups, waiting days for revisions, and paying hundreds per room. Interior designers spend hours manually creating mood boards and concept renders for client presentations. Real estate agents need affordable virtual staging but existing solutions are either too expensive for individual listings or produce unrealistic results. There was a clear gap for an accessible, instant AI tool that could generate high-quality room redesigns from a simple photo and text description.",
    approach:
      "Identified the opportunity, validated the idea, and built the entire product solo. Connected an AI image generation model to a custom pipeline that accepts room photos and natural language style descriptions, then returns redesigned versions that preserve the original room layout. The real work was in the product layer: designing an intuitive three-step flow (upload, describe, transform), building a credit-based subscription system with Stripe, and creating a marketing site that speaks to three distinct audiences: homeowners, designers, and real estate agents. Shipped the full product end-to-end: AI integration, web app, payments, and go-to-market.",
    results: [
      {
        metric: "< 30s",
        description: "From photo upload to AI-generated redesign",
      },
      {
        metric: "End-to-end",
        description: "AI, app, payments, and marketing, shipped solo",
      },
      {
        metric: "Live",
        description: "Fully launched SaaS product accepting customers",
      },
    ],
  },
  {
    slug: "synthminds-brand-platform",
    draft: true,
    title: "Synthminds: AI Consulting Brand & Web Platform",
    image: "/synthminds-site.png",
    cover: "/case-synthminds-cover.jpg",
    summary:
      "Designed and built the complete brand identity and web platform for Synthminds, an AI consulting and education firm working with enterprise clients including NVIDIA, PwC, and Kraft Heinz.",
    categories: ["UX/UI Design", "AI Strategy"],
    client: "Synthminds AI",
    timeline: "6 weeks",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    url: "https://synthminds.ai",
    clientBlurb:
      "An AI consulting and education firm working with enterprise clients including NVIDIA, PwC, and Kraft Heinz, across consulting, education, design, and integration.",
    challengeSummary:
      "Synthminds' digital presence didn't match the calibre of its enterprise roster, and it failed to communicate the breadth of its four service pillars clearly enough to convert enterprise leads.",
    solution:
      "A premium dark-themed brand system and web platform: an immersive hero, a distinctive service-pillar card system, and a fully responsive, performance-tuned build.",
    contact: {
      name: "William Shields",
      role: "Founder & Principal, Synthminds",
      image: "/william-shields.png",
    },
    challenge:
      "Synthminds needed a digital presence that matched the caliber of their enterprise client roster (NVIDIA, PwC, HP, Kraft Heinz) while making complex AI consulting and education services feel approachable. Their existing presence lacked the visual authority to convert enterprise leads and failed to communicate the breadth of their four service pillars: consulting, education, design, and integration.",
    challengeBlocks: [
      {
        kind: "text",
        text: "William Shields is the founder and principal of Synthminds, an AI consulting and education firm whose client roster reads like a enterprise shortlist: NVIDIA, PwC, HP, Kraft Heinz. The work was already enterprise-grade. The website wasn't telling that story.",
      },
      {
        kind: "text",
        text: "The gap was specific. Synthminds runs four distinct service pillars, consulting, education, design, and integration, and the existing site treated them as an afterthought, a list buried below the fold rather than the actual breadth of the offer. On top of that, the subject matter itself works against you: AI consulting can read as either intimidatingly technical or vague marketing fluff, and the site had to avoid both.",
      },
      { kind: "heading", label: "What The Site Needed To Do" },
      {
        kind: "list",
        ordered: true,
        items: [
          "Read as enterprise-grade on arrival, so a prospect who already works with NVIDIA or PwC doesn't have to take a leap of faith.",
          "Make the four service pillars, not just one AI buzzword, immediately clear and easy to tell apart.",
          "Feel approachable despite the technical subject matter, so the site persuades rather than intimidates.",
        ],
      },
    ],
    approach:
      "Designed a premium dark-themed brand system pairing Playfair Display serif headings with clean sans-serif body text to balance authority with approachability. Built an immersive hero experience with video backgrounds and atmospheric gradient overlays. Created a distinctive gradient card system for the four service pillars with interactive glow effects. Implemented asymmetric grid layouts for blog content, a client logo showcase, and testimonial sections with frosted-glass treatments. Delivered a fully responsive Next.js build optimized for performance and SEO.",
    approachBlocks: [
      { kind: "heading", label: "Brand System" },
      {
        kind: "text",
        text: "The tension to resolve was authority versus approachability. Too corporate and the AI feels cold and inaccessible; too casual and an enterprise buyer stops taking it seriously. I designed a premium dark-themed system and paired a serif, Playfair Display, for headings against a clean sans-serif body. The serif carries the authority, the sans-serif body keeps every page easy to actually read.",
      },
      { kind: "heading", label: "Hero Experience" },
      {
        kind: "text",
        text: "The homepage hero leads with video backgrounds and atmospheric gradient overlays rather than a static image, so the first few seconds feel like a considered, premium product rather than a template. For a firm whose own pitch is sophistication in AI, the site's first impression had to demonstrate that same sophistication before a single word is read.",
      },
      { kind: "heading", label: "The Four Pillars" },
      {
        kind: "text",
        text: "Consulting, education, design, and integration needed to stop reading as a buried list and start reading as four clear, equally weighted offers. I built a distinctive gradient card system with interactive glow effects for each pillar, so a visitor can tell at a glance that Synthminds is four real capabilities, not one narrow service with extra words attached.",
      },
      { kind: "heading", label: "Proof & Content" },
      {
        kind: "text",
        text: "Trust for an enterprise buyer is won with proof, not adjectives. I built a client logo showcase to put the NVIDIA, PwC, HP, and Kraft Heinz roster where it belongs, front and center, along with testimonial sections in a frosted-glass treatment and asymmetric grid layouts for blog content, so the site reads as a substantial, ongoing publication rather than a one-time brochure.",
      },
      { kind: "heading", label: "Performance & Build" },
      {
        kind: "text",
        text: "None of the visual ambition matters if the site is slow or ranks poorly. I delivered a fully responsive Next.js build, tuned for performance and SEO from the start, so the premium feel holds up on every device and the site is actually findable, not just good-looking once someone arrives.",
      },
    ],
    pullQuote:
      "Trust for an enterprise buyer is won with proof, not adjectives.",
    testimonial: {
      quote:
        "For a long time, our website was the weakest part of how we showed up. It didn't represent the level we were at. Josh led the redesign, and the difference is night and day. Now prospects compliment the site before the first call. If you want someone who treats your site like it's their own, it's Josh.",
      author: "William Shields",
      role: "Founder and Principal of Synthminds, an AI consultancy and prompt engineering firm whose work has supported teams such as NVIDIA, HP, PwC, and Kraft Heinz",
      image: "/william-shields.png",
      href: "https://fa0ac5d6.click.kit-mail3.com/v8u4gm5v3gimuxk2g03ughvkooonpf9hd0n8m/qvh8h7hd5x7456ilhk/aHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2luL3NoaWVsZHMtd2Vz",
    },
    results: [],
  },
  {
    slug: "northern-touch-vintage",
    draft: true,
    title:
      "Building a Photoreal 3D Storefront for a Toronto Vintage Shop That Changes With the Weather",
    cardTitle: "A Photoreal 3D Storefront for a Toronto Vintage Shop",
    image: "/case-ntv-hero.jpg",
    cover: "/case-ntv-cover.jpg",
    fullHero: {
      video: "/case-ntv-hero",
      poster: "/case-ntv-hero-poster",
      posterMobile: "/case-ntv-hero-mobile-poster",
      title: "Northern Touch Vintage",
      subtitle: "A photoreal 3D storefront that changes with Toronto's weather.",
    },
    url: "https://northern-touch-vintage.vercel.app",
    summary:
      "A vintage streetwear shop on Richmond Street West, rebuilt in 3D down to the brickwork. The street outside follows Toronto's season, time of day and weather, and every piece on the rails comes live from the shop's Shopify.",
    categories: ["Website Design", "3D", "E-commerce"],
    client: "Northern Touch Vintage",
    timeline: "2026",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    clientBlurb:
      "A one-of-one vintage streetwear shop at 594 Richmond St W, Toronto, run by its owner and curator, Aly Jamal.",
    challengeSummary:
      "The shop is the selling point. A standard store template turns a room full of character into a grid of product tiles, and every piece is gone once it sells.",
    solution:
      "A photoreal model of the real shop, inside and out, that keeps Toronto's clock and weather, with live Shopify stock hung on its rails.",
    contact: {
      name: "Aly Jamal",
      role: "Owner & Curator, Northern Touch Vintage",
      image: "/case-ntv-aly.jpg",
    },
    results: [
      { metric: "37", description: "Photoreal storefront scenes" },
      { metric: "95 min", description: "To render one desktop still" },
      { metric: "4", description: "Holidays the street dresses up for" },
      { metric: "1", description: "Source for every product: Shopify" },
    ],
    resultsStripOnly: true,
    challenge:
      "People don't come to Northern Touch for a T-shirt. They come for the room: the mural, the rails, the lounge in the back.",
    challengeBlocks: [
      {
        kind: "text",
        text: "People don't come to Northern Touch for a T-shirt. They come for the room: the mural, the rails, the lounge in the back.",
      },
      {
        kind: "text",
        text: "Vintage is one of a kind. Each piece exists once, sells once, and is gone. A store built like a catalogue makes every shop look the same, and leaves nothing behind when the rails empty out.",
      },
      { kind: "heading", label: "What The Site Needed To Do" },
      {
        kind: "list",
        ordered: true,
        items: [
          "Feel like standing on Richmond Street, outside the actual door.",
          "Show only what is really for sale, straight from Shopify, with nothing to maintain twice.",
          "Let people book time in the shop, not just buy online.",
        ],
      },
    ],
    pullQuote: "The shop is the selling point, so the shop became the website.",
    approach:
      "I rebuilt the shop and its street in Blender from photos, rendered every season, time of day and weather, and hung live Shopify stock on the rails.",
    approachBlocks: [
      { kind: "heading", label: "The Real Street, Rebuilt" },
      {
        kind: "text",
        text: "I modelled the block in Blender from photos of the building: the brick bay and arched sash windows, the front door, the signage, and the neighbours either side. Surfaces come from Poly Haven scans, matched round by round against the real thing.",
      },
      {
        kind: "image",
        src: "/case-ntv-storefront-photo.jpg",
        caption: "594 Richmond St W, the reference for every render.",
      },
      {
        kind: "beforeAfter",
        title: "The storefront, first build and now",
        before: "/case-ntv-before.jpg",
        after: "/case-ntv-after.jpg",
      },
      { kind: "heading", label: "Toronto's Clock, Toronto's Weather" },
      {
        kind: "text",
        text: "The street follows the visitor's season and time of day: morning, day, evening and night. Live weather picks clear, cloudy, rain or snow. Snow, rain and fireworks are drawn over the scene in three depths, so the street is never a frozen photo.",
      },
      {
        kind: "video",
        src: "/case-ntv-timelapse.mp4",
        poster: "/case-ntv-timelapse-poster.jpg",
        caption: "Fall, winter and the holidays, scene by scene.",
      },
      { kind: "image", src: "/case-ntv-winter-snow.jpg", caption: "A snowy winter night.", wide: true },
      { kind: "heading", label: "Dressed for the Day" },
      {
        kind: "text",
        text: "Canada Day, Halloween, Christmas and New Year's Eve each get their own renders, from flags and bunting to pumpkins on the steps and fireworks over the roofline.",
      },
      { kind: "image", src: "/case-ntv-halloween.jpg", caption: "Halloween night.", wide: true },
      { kind: "heading", label: "Step Inside" },
      {
        kind: "text",
        text: "Through the door is the shop itself: the front room, the green wall, the back-room mural, the lounge. Garments hang where they hang in real life, and each rail opens straight onto what's for sale.",
      },
      { kind: "image", src: "/case-ntv-shop-photo.jpg", caption: "The shop, photographed.", wide: true },
      { kind: "image", src: "/case-ntv-interior.jpg", caption: "The shop, rendered.", wide: true },
      { kind: "heading", label: "Shopify as the Only Source" },
      {
        kind: "text",
        text: "Every product, price, photo and stock level comes from the shop's Shopify, cached at the edge. Sold pieces move to an Archive, so the work stays visible as a lookbook. The bag checks every piece against its live listing on load, on open and before checkout, and stops if anything has changed.",
      },
      { kind: "image", src: "/case-ntv-archive.jpg", caption: "The Archive, open beside the room.", wide: true },
      { kind: "image", src: "/case-ntv-product.jpg", caption: "A product page.", wide: true },
      { kind: "heading", label: "Booking and Phones" },
      {
        kind: "text",
        text: "Private shopping and personal styling are booked right in the panel. Phones get their own portrait render of every scene and one floating bar for Shop, Book, About and Contact.",
      },
      { kind: "image", src: "/case-ntv-phones.jpg", caption: "The storefront, the room and booking on a phone.", wide: true },
      { kind: "heading", label: "Performance" },
      {
        kind: "text",
        text: "Scenes ship as AVIF and WebP at the size each screen needs, from phones to 5K displays and 32:9 ultra-wides. The site runs on Astro and Vercel, with real, indexable pages behind every view.",
      },
    ],
    resultBlocks: [
      {
        kind: "text",
        text: "A storefront that looks like the street outside your window right now, and a shop you can walk into from anywhere.",
      },
      {
        kind: "list",
        items: [
          "37 storefront scenes across four seasons, four times of day and four kinds of weather.",
          "Holiday renders for Canada Day, Halloween, Christmas and New Year's Eve.",
          "A photoreal interior with live stock on its rails.",
          "Shopify checkout, with every piece checked against its live listing.",
          "Booking for private shopping and personal styling.",
        ],
      },
    ],
  },
];

/**
 * Display order for /work and for each case study's "Next case study" link.
 * RoomLab is intentionally left out of the listing.
 */
const listingOrder: string[] = [
  "shiki-studios-acting-school",
  "splash-inn-dive-resort",
  "synthminds-brand-platform",
  "ai-image-creation-course",
  "northern-touch-vintage",
];

/** Case studies that are live on the site (drafts excluded). */
export const publishedCaseStudies = caseStudies.filter((s) => !s.draft);

/** Listing order, drafts excluded. */
export const caseStudyOrder: string[] = listingOrder.filter((slug) =>
  publishedCaseStudies.some((s) => s.slug === slug),
);
