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
  | { kind: "table"; columns: string[]; rows: string[][] }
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
      "Sign-Ups Up 41%: Rebuilding the Website for a Toronto Acting School with Alumni on Netflix",
    cardTitle: "Sign-Ups Up 41% for a Toronto Acting School with Alumni on Netflix",
    image: "/shiki-studios.jpg",
    cover: "/case-shiki-stage.png",
    url: "https://shikistudios.com",
    summary:
      "A premium rebuild for a Toronto on-camera acting school whose alumni appear on Netflix, Prime Video, and Paramount+. The new site leads with the actors' own work, lets people book every service online, and took the mobile speed score from 43 to 98.",
    categories: ["Website Design", "Web Development", "Conversion"],
    client: "Shiki Studios",
    timeline: "2026",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    clientBlurb:
      "A premium on-camera acting school in Toronto, founded by working actor Kayleigh Shikanai. Alumni have gone on to appear on Netflix, Prime Video, and Paramount+.",
    challengeSummary:
      "The website didn't match the calibre of the school. It undersold Shiki's track record, created friction between interest and booking, and gave Kayleigh no visibility into what their ad spend was doing.",
    solution:
      "A rebuild led by demo reel footage, with social proof up front, Cal.com and Stripe booking, full analytics, and automatic follow-up for unfinished sign-ups.",
    contact: {
      name: "Kayleigh Shikanai",
      role: "Founder, Shiki Studios",
      image: "/founder-kayleigh.webp",
    },
    challenge: [
      "The school was thriving, with a loyal community and an impressive track record. The website didn't show it. My job was to bring it up to the level of the work and make the next step easy for an interested actor.",
    ],
    resultsLine:
      "+41% sign-ups · mobile speed score 43 → 98 · 7× faster on mobile · 100/100 accessibility and SEO",
    challengeBlocks: [
      {
        kind: "text",
        text: "Kayleigh Shikanai is a working actor and the founder of Shiki Studios, a premium on-camera acting school in Toronto whose alumni have gone on to appear on Netflix, Prime Video, and Paramount+.",
      },
      {
        kind: "text",
        text: "The school was thriving, with a loyal community and an impressive track record. The website didn't show it. My job was to bring it up to the level of the work and make the next step easy for an interested actor.",
      },
      { kind: "heading", label: "Website goals" },
      {
        kind: "list",
        ordered: true,
        items: [
          "Feel premium from the first second, the way the school itself does.",
          "Remove the friction between interest and booking, so an actor could move forward the moment they were ready.",
          "Show Kayleigh what their marketing was doing, so they could spend on ads with confidence.",
        ],
      },
      {
        kind: "text",
        text: "That last point mattered more than it sounds. Kayleigh was paying for ads without analytics to show where visitors came from or which ones booked.",
      },
    ],
    approach: [
      "I rebuilt the site around demo reel footage and the school's track record, added live booking and payment, set up analytics, and built an automatic follow-up for actors who leave before paying.",
    ],
    results: [
      { metric: "+41%", description: "Sign-ups after launch, as reported by the founder" },
      { metric: "43 → 98", description: "Mobile performance score" },
      { metric: "7× faster", description: "Main content on mobile loads in 2.0s, down from 15.4s" },
      { metric: "100/100", description: "Accessibility and SEO scores" },
    ],
    resultBlocks: [
      {
        kind: "text",
        text: "Sign-ups rose 41% after the new site launched, during a season when Kayleigh expected them to dip.",
      },
      {
        kind: "text",
        text: "The site is also far faster, especially on phones.",
      },
    ],
    testimonial: {
      quote:
        "I've received a lot of compliments on the website. It gives Shiki Studios a more prestige, high-quality look. Sign-ups are up 41% since the new site launched. It's summer, when I expected them to dip, but we nearly matched my best month of the year. I love it.",
      author: "Kayleigh Shikanai",
      role: "Founder, Shiki Studios",
      image: "/founder-kayleigh.webp",
    },
    pullQuote:
      "If the strongest thing about the school is its results, those results should be working on the visitor from the very first second.",
    approachBlocks: [
      { kind: "heading", label: "Hero section" },
      {
        kind: "text",
        text: "The hero is the first thing anyone sees, and often what decides whether they stay. So I asked one question: what's the most powerful thing I could show someone in those first few seconds?",
      },
      {
        kind: "text",
        text: "The answer was the work itself. The hero leads with demo reel footage, the very thing a student walks away with after the class. Visitors see the outcome before they read a word about it.",
      },
      {
        kind: "beforeAfter",
        title: "The hero, before and after",
        before: "/case-shiki-before.png",
        after: "/case-shiki-hero-after.jpg",
      },
      {
        kind: "text",
        text: "I paired it with social proof. Many acting studios have impressive credits but bury them several scrolls down or on a separate page. Shiki's track record sits right in the hero, and the rest of the page builds on it.",
      },
      { kind: "heading", label: "Booking" },
      {
        kind: "text",
        text: "Every extra step between deciding and booking costs you people. I added live Cal.com booking for coaching, self-tapes, demo reel shoots, career consultations, and studio rentals. An actor can see what's open, pick a time, and confirm without sending an email.",
      },
      {
        kind: "text",
        text: "For the flagship five-week class, I built Stripe payment into the sign-up, with two clear choices: a $100 deposit to hold a seat, or full payment upfront.",
      },
      { kind: "heading", label: "Analytics" },
      {
        kind: "text",
        text: "I set up Google Analytics so that, for the first time, Kayleigh can see where visitors come from, which services get the most attention, and where people book. Their marketing decisions can now start from real data.",
      },
      { kind: "heading", label: "Performance" },
      {
        kind: "text",
        text: "I treated speed as seriously as design. The site is built on Next.js, with images and video sized for each device and extra care on mobile, where most of the school's visitors are.",
      },
      { kind: "heading", label: "Improving it after launch" },
      {
        kind: "text",
        text: "Launch wasn't the end of the job. Some actors were starting the sign-up form and leaving before they paid, and nothing was bringing them back.",
      },
      {
        kind: "text",
        text: "So I built a follow-up. If someone leaves before paying, they get one friendly email about an hour later, with a link that takes them back to sign-up with their answers already filled in. It only ever sends once, and it doesn't go to anyone who has already paid or opted out.",
      },
      {
        kind: "text",
        text: "In the first month, 3% of the actors who got that email went on to enrol and pay. They had already left, and Kayleigh didn't have to chase anyone.",
      },
    ],
    report: {
      subtitle:
        "Homepage scores from Google's Lighthouse, the test behind PageSpeed. “After” is the middle of three runs in December 2026. Scores vary slightly between runs.",
      gauges: [
        { label: "Mobile performance score", before: 43, after: 98 },
        { label: "Desktop performance score", before: 44, after: 99 },
      ],
      bars: [
        { label: "Mobile main content loads", before: 15.4, after: 2.0, unit: "s" },
        { label: "Desktop main content loads", before: 3.8, after: 0.9, unit: "s" },
        { label: "Mobile Speed Index", before: 23.7, after: 2.2, unit: "s" },
      ],
    },
  },
  {
    slug: "splash-inn-dive-resort",
    title:
      "Direct Bookings Up 50%: Rebuilding the Website for Roatán's #1 Rated Dive Resort",
    cardTitle: "Direct Bookings Up 50% for Roatán's #1 Rated Dive Resort",
    image: "/case-splashinn-home-after.png",
    cover: "/case-splashinn-cover.jpg",
    url: "https://roatansplashinn.com",
    summary:
      "Direct bookings at Roatán's #1 rated dive resort on TripAdvisor were running 30% behind the previous year. I rebuilt its website in English, Spanish, and French, with real prices, full-scale photography, and pages Google could finally read. In the first three full months after launch, direct bookings were up 50% on the same months a year earlier.",
    categories: ["Website Design", "Branding", "Web Development", "SEO"],
    client: "Splash Inn Dive Resort",
    timeline: "2026",
    datePublished: "2026-08-05",
    relatedOffer: { slug: "website-design", label: "Website Design" },
    clientBlurb:
      "The #1 rated dive resort in Roatán on TripAdvisor: a family-run, 25-room boutique hotel and five-star dive centre on the waterfront in West End, Honduras. Its guests fly in from North America and Europe and book $1,000 to $1,600 packages weeks in advance, almost entirely on the strength of the website.",
    challengeSummary:
      "Direct bookings were running 30% behind the previous year, on a decade-old WordPress site with its prices locked inside images and three languages that weren't connected.",
    solution:
      "A rebuilt website in English, Spanish, and French, with readable prices, full-scale photography, a new wordmark, and every old link carried over.",
    contact: {
      name: "Rafa",
      role: "Owner, Splash Inn Dive Resort",
    },
    challenge: [
      "Guests commit to a $1,000 to $1,600 package weeks before they arrive, almost entirely on what they find online. The old site wasn't helping them decide. From May to July 2026, its last full months, direct bookings fell 30% compared with the year before, and visits from unpaid search were down 11%.",
      "The site had been running on the same WordPress install for a decade, and it hadn't kept pace with the resort behind it.",
    ],
    resultsLine:
      "+50% direct bookings · +20% visits from unpaid search · 2× French and Spanish search visits · 3× daily visits from AI assistants",
    challengeBlocks: [
      {
        kind: "text",
        text: "Guests commit to a $1,000 to $1,600 package weeks before they arrive, almost entirely on what they find online. The old site wasn't helping them decide. From May to July 2026, its last full months, direct bookings fell 30% compared with the year before, and visits from unpaid search were down 11%.",
      },
      {
        kind: "text",
        text: "The site had been running on the same WordPress install for a decade, and it hadn't kept pace with the resort behind it.",
      },
      { kind: "heading", label: "What was getting in the way" },
      {
        kind: "list",
        items: [
          "Every price was a picture. The all-inclusive rates sat inside an image file. Google couldn't read them, a screen reader couldn't announce them, and a guest couldn't copy one into an email.",
          "Nothing told Google what the pages were. None of them carried the labels that identify a hotel, a room, a price, or a diving course.",
          "The photography couldn't be found. Only 1% of pages had image descriptions, so the resort's strongest asset was hidden from image search.",
          "Google was writing the pitch. 61% of pages had no search summary, so Google picked its own text.",
          "The three languages weren't connected. The same room had three unrelated addresses, so Google had little reason to show the Spanish page to someone searching in Spanish.",
        ],
      },
    ],
    approach: [
      "I rebuilt the site around full-scale photography, designed a new wordmark, published every rate as real text, linked all three languages, and carried every old link over to the new site.",
    ],
    results: [
      {
        metric: "+50%",
        description: "Direct bookings, September to November, year on year",
      },
      {
        metric: "+20%",
        description: "Visits from unpaid search, year on year",
      },
      {
        metric: "2×",
        description: "Search visits to the French and Spanish pages",
      },
      {
        metric: "3×",
        description: "Daily visits from ChatGPT and other AI assistants",
      },
    ],
    approachBlocks: [
      { kind: "heading", label: "Designing for the experience" },
      {
        kind: "text",
        text: "Booking a resort means handing over your vacation, weeks ahead, on trust. The site has to earn that trust before a single email.",
      },
      {
        kind: "text",
        text: "The old site showed the resort in small, cramped images. I rebuilt it around full-scale photography of the water, the dock, the reef, and the rooms, and worked closely with the client to bring their strongest assets to the front.",
      },
      {
        kind: "beforeAfter",
        title: "The homepage, before and after",
        before: "/case-splashinn-home-before.png",
        after: "/case-splashinn-home-after.png",
      },
      {
        kind: "beforeAfter",
        title: "The rooms, before and after",
        before: "/case-splashinn-rooms-before.png",
        after: "/case-splashinn-rooms-after.png",
      },
      { kind: "heading", label: "Brand and logo" },
      {
        kind: "text",
        text: "I designed a new Splash Inn wordmark, a hand-worked script paired with a clean, spaced DIVE RESORT lockup. It runs through the whole site, down to the favicon.",
      },
      {
        kind: "image",
        src: "/case-splashinn-logo.png",
        caption: "The Splash Inn Dive Resort wordmark.",
        gradient: true,
        wide: true,
      },
      { kind: "heading", label: "Prices guests can actually read" },
      {
        kind: "text",
        text: "I took every rate out of the images and published it as real text, showing what each person pays depending on how many are travelling. Rates for non-diving companions and a full list of upgrades went on the site for the first time.",
      },
      {
        kind: "beforeAfter",
        title: "Rates and packages, before and after",
        before: "/case-splashinn-rates-before.png",
        after: "/case-splashinn-rates-after.png",
      },
      { kind: "heading", label: "Three languages, treated equally" },
      {
        kind: "text",
        text: "The Spanish site grew from 28 pages to 73, and the French from 23 to 73. Every version of a page is now linked to its translations, so Google can show each guest the right one.",
      },
      {
        kind: "beforeAfter",
        title: "The Spanish homepage, before and after",
        before: "/case-splashinn-es-before.png",
        after: "/case-splashinn-es-after.png",
      },
      { kind: "heading", label: "Moving without losing anything" },
      {
        kind: "text",
        text: "Nearly every address changed, so I mapped all 181 of the old site's links to a live page on the new one. Bookmarks kept working, and Google could follow every old page to its replacement.",
      },
      { kind: "heading", label: "Improving it after launch" },
      {
        kind: "text",
        text: "Launch wasn't the end of the job. I watched how guests used the site and kept refining it. Each package price now opens a request form with the package and group size already filled in, and the guest's choice and price stay visible while they complete it. Booking clicks and form requests are now tracked, so the resort can see what the site brings in.",
      },
    ],
    resultBlocks: [
      { kind: "heading", label: "Direct bookings went from behind to ahead" },
      {
        kind: "text",
        text: "Before the new site, direct bookings were down 30% on the previous year. In the first three full months after launch, they were up 50%.",
      },
      { kind: "heading", label: "More people found the resort" },
      {
        kind: "list",
        items: [
          "Unpaid search visits rose 20% on the previous year, from 2,906 to 3,486. On the old site, they had been falling.",
          "French and Spanish search visits doubled, from 95 to 192.",
          "Visits from AI assistants tripled, from 0.85 a day to 2.7.",
        ],
      },
      { kind: "heading", label: "The whole site is now readable" },
      {
        kind: "table",
        columns: ["Pages with", "Before", "After"],
        rows: [
          ["Structured data", "0%", "100%"],
          ["Image descriptions", "1%", "100%"],
          ["Search summaries", "39%", "100%"],
          ["Links between languages", "44%", "100%"],
        ],
      },
      { kind: "heading", label: "Reading these numbers honestly" },
      {
        kind: "text",
        text: "This is a small resort, so the booking numbers are small, and a few bookings can move the percentage a lot. Ads, prices, and demand play a part too, and AI assistants are growing everywhere. I can't credit the website with all of it. What I can say is that direct bookings and search visits were both behind the previous year before the new site, and both moved ahead after it.",
      },
      {
        kind: "text",
        text: "Direct bookings are from the resort's booking system, counted by the date they were made. Visits are from Google Analytics. Unpaid search compares 1 September to 21 December in 2025 and 2026, excluding a spike in bot traffic on 4 to 9 November. French and Spanish visits compare 1 September to 3 November. AI assistant visits compare 13 May to 31 July with August to November 2026.",
      },
    ],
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
    title:
      "Building a Photoreal 3D Storefront for a Toronto Vintage Shop",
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
  "northern-touch-vintage",
  "synthminds-brand-platform",
  "ai-image-creation-course",
];

/** Case studies that are live on the site (drafts excluded). */
export const publishedCaseStudies = caseStudies.filter((s) => !s.draft);

/** Listing order, drafts excluded. */
export const caseStudyOrder: string[] = listingOrder.filter((slug) =>
  publishedCaseStudies.some((s) => s.slug === slug),
);
