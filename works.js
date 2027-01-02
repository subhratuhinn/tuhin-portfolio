/* Everything on the page that changes lives in this file, apart from the
   playlists (lists.js, from sync-playlists.py) and the records (mix.js, from
   sync-spotify.py).

   A film needs three files, all named after its key:
     media/KEY.mp4        a silent clip of a few seconds, shown on the page
     media/KEY.webp       a still from it
     media/full/KEY.mp4   the whole film with sound, opened by a click
   `clip` points at a clip kept somewhere else, here the ones the opening uses.
   `wide: true` marks a landscape film, `post: true` a 4 by 5 one. Links are [label, address].
   A mini-documentary needs only the clip and the still: its card turns over to
   the reel in `insta`, or to the profile when there is none. `still: true`
   means there is no clip yet, only media/KEY.webp.

   Phones get their own copies from media/phone/, made by sync-phone.py: PHONE
   lists the films that have a lighter one, and `tall` in HERO names the cut
   framed for an upright screen. A film in neither is already the right size. */

const FILMS = {
  /* Mini-documentaries */
  "seedhe-maut": { name: "Seedhe Maut", insta: "https://www.instagram.com/reel/DdlrUONt-3K/" },
  "tanmay-bhat": { name: "Tanmay Bhat", insta: "https://www.instagram.com/reel/DNiS1nryhfO/" },
  "bhuvan-bam": { name: "Bhuvan Bam", insta: "https://www.instagram.com/reel/DRHaos9kmWt/", tag: "Mini-documentary, 2025", text: "The entire journey of BB Ki Vines. My very first video to pass 1 million views.", links: [["Instagram", "https://www.instagram.com/reel/DRHaos9kmWt/"]] },
  "karan-aujla": { name: "Karan Aujla", insta: "https://www.instagram.com/reel/DR69GozEqt8/" },
  "samay-raina": { name: "Samay Raina" },
  "arpit-bala": { name: "Arpit Bala" },
  "satyajit-ray": { name: "Satyajit Ray" },

  /* Brands */
  "district": { name: "District × Gorillaz", tag: "Brand reel, 2026", text: "Who Gorillaz are, ahead of their first India shows in January 2027.", links: [["Instagram", "https://www.instagram.com/reel/DhIVaf7ty85/"]] },
  "urban": { name: "Urban Company", tag: "Brand film", post: true, text: "Why an AC still struggles after a routine clean, and what FoamJet deep cleaning reaches." },
  "preparoo": { clip: "hero/preparoo", name: "Preparoo", tag: "Launch film, 2026", wide: true, text: "The launch video for Preparoo's CAT vertical. I did the motion work.", links: [["Instagram", "https://www.instagram.com/reel/DcJJ4aIRSse/"], ["preparoo.app", "https://mba.preparoo.app/"]] },
  "dezerv": { name: "Dezerv", tag: "Brand reel, 2026", text: "A mutual fund portfolio, explained as a jigsaw." },
  "bluorng": { name: "Bluorng", tag: "Quick cut, 2025", text: "A quick cut on the streetwear label.", links: [["Instagram", "https://www.instagram.com/reel/DLzjLdRyzOu/"], ["bluorng.com", "https://bluorng.com/"]] },
  "brkthru": { name: "Brkthru", tag: "Quick cut, 2025", text: "A quick cut for the clothing label." },
  "dfc": { name: "Days for Clothing", tag: "Quick cut, 2025", text: "A quick cut on dfc.", links: [["Instagram", "https://www.instagram.com/reel/DQo0SnYj-rH/"], ["daysforclothing.com", "https://daysforclothing.com/"]] },
  "khilwaad": { name: "Khilwaad", tag: "Reels, 2025", text: "I worked on this IP's reels with Perception Media. 100K+ views generated.", links: [["Instagram", "https://www.instagram.com/reel/DLFMizDhuq4/"]] },
  "seek": { clip: "hero/seek", name: "Seek Discomfort", tag: "Motion film, 2026", wide: true, text: "The internet made you seek discomfort. The obsessed don't wait.", links: [["Instagram", "https://www.instagram.com/reel/DWkIUOUktTa/"]] },

  /* Events */
  "iaff": { clip: "hero/iaff", name: "India AI Film Festival", tag: "Festival film, 2026", wide: true, text: "I came to Delhi and went on to host the festival at Qutub Minar with friends I met online.", links: [["Instagram", "https://www.instagram.com/reel/DU_BAXpkgQf/"]] },
  "arweave": { clip: "hero/arweave", name: "Arweave India", tag: "Event film, 2025", wide: true, text: "I was the content creator for Hacker House and both days of Arweave Day India. OnlyArweave featured it.", links: [["Instagram", "https://www.instagram.com/reel/DJHJ_NkSUjR/"], ["Hacker House", "https://x.com/thesubhratuhin/status/1915459059714843052"], ["Day 1", "https://x.com/thesubhratuhin/status/1915819068747354164"], ["Day 2", "https://x.com/thesubhratuhin/status/1916235137018368304"], ["OnlyArweave", "https://x.com/onlyarweave/status/1915828176485552547"]] },

  /* Spec and personal */
  "openai": { clip: "hero/openai", name: "OpenAI", tag: "Spec film, 2026", wide: true, text: "One dot, drawn out into data points." },
  "nothing": { name: "Nothing Phone (3a)", tag: "Spec motion, 2025", text: "What if Nothing was everything? Three interface studies in one frame." },

  /* Localhost */
  "ep1": { name: "Life journal, episode 1", place: "Japan", tag: "Hardeep × Localhost", wide: true, text: "Hokkaido, Tokyo and the setup for the Tokyo AI Film Hackathon." },
  "ep2": { name: "Life journal, episode 2", place: "Tokyo", tag: "Hardeep × Localhost", wide: true, text: "The hackathon itself, an afternoon in Harajuku and a flight to India.", links: [["Instagram", "https://www.instagram.com/reel/DWofURmmhqR/"]] },
  "ep3": { name: "Life journal, episode 3", place: "California", tag: "Hardeep × Localhost", wide: true, text: "Los Angeles, San Francisco and a tour of the new office.", links: [["Instagram", "https://www.instagram.com/reel/DZeOIIkhBTC/"]] },
  "nyc": { clip: "hero/nyc", name: "Life journal, episode 4", place: "New York", tag: "Hardeep × Localhost, 2026", wide: true, text: "The night the Knicks won, the beach and the fourth of July.", links: [["Instagram", "https://www.instagram.com/reel/Da2AEJqPsbH/"]] },
  "iaff-localhost": { name: "India is not for beginners", place: "Delhi", tag: "India AI Film Festival × Localhost, 2026", wide: true, text: "The film that invited people to Qutub Minar.", links: [["Instagram", "https://www.instagram.com/reel/DUnz9tVk4rL/"]] },

  /* Dhandha School */
  "dhandha": { clip: "hero/dhandha", name: "Dhandha School launch video", tag: "Launch video, 2027", wide: true, text: "India's business school for the age of AI.", links: [["Instagram", "https://www.instagram.com/reel/DhspqSLhIeq/"], ["dhandhaschool.com", "https://www.dhandhaschool.com/"]] },
  "cohort": { name: "Cohort 2 update", tag: "Dhandha School, YouTube", wide: true, links: [["YouTube", "https://www.youtube.com/watch?v=HzaTtcq7Uuw"]] },
  "launch": { name: "How to make a launch video", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/DghxWfwxDBo/"]] },
  "alta": { name: "Alta Living", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/DhSuJzkxTUX/"]] },
  "startup": { name: "Startup 101", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/De4S3TLPBMD/"]] },
  "dmart": { name: "Reading DMart's balance sheet", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/DfPuTXQIFRm/"]] },
  "neysa": { name: "Neysa AI", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/Df7mg6VB0yt/"]] },
  "podcast": { name: "Podcast research with Vivek", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/Df_p-nuNseP/"]] },
  "tam": { name: "TAM, SAM, SOM", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/DfG5sx_R4Uz/"]] },
  "internship": { name: "216 companies for internships", tag: "Dhandha School, reel", links: [["Instagram", "https://www.instagram.com/reel/DfRuHJLBYsf/"]] }
};

const PHONE = {
  "seedhe-maut": "seedhe-maut", "tanmay-bhat": "tanmay-bhat", "bhuvan-bam": "bhuvan-bam", "karan-aujla": "karan-aujla", "samay-raina": "samay-raina", "arpit-bala": "arpit-bala", "satyajit-ray": "satyajit-ray",
  "preparoo": "preparoo", "seek": "seek", "iaff": "wide-iaff", "arweave": "wide-arweave", "nyc": "wide-nyc", "dhandha": "wide-dhandha"
};

/* The opening films, in order. `film` is what "Watch the film" opens, `tall`
   the copy an upright phone or tablet plays, edge to edge.
   `light` marks a white film, which gets black text: true for all of it, or a
   list of [from, to] seconds. `tallLight` is the same list for the upright
   copy, where the camera shows other parts. `ink: true` picks black or white for
   every letter instead, for films whose own type passes under them.
   `brief` takes the place of `sub`, `kind` and `year` on a wide screen, for a
   film with big type in the middle, where those two would sit on top of it.
   `lift: true` slides an all-white film up so its words clear the captions. */
const HERO = [
  { tab: "Hola Amigo", clip: "hello", tall: "hello" },
  { tab: "Arweave India", clip: "hero/arweave", tall: "arweave", film: "arweave", title: "Arweave India", sub: "Arweave Day India, Bengaluru", kind: "Event film", year: 2025 },
  { tab: "IAFF", clip: "hero/iaff", tall: "iaff", film: "iaff", title: "India AI Film Festival", sub: "Qutub Minar, Delhi", kind: "Festival film", year: 2026 },
  { tab: "Dhandha School", clip: "hero/dhandha", tall: "dhandha-full", film: "dhandha", title: "Dhandha School", sub: "India's business school for the age of AI", kind: "Launch video", year: 2027, brief: "Launch video, 2027", ink: true, light: [[0, 1.969], [5.572, 60]], tallLight: [[0, 1.969], [3.403, 60]] },
  { tab: "Preparoo", clip: "hero/preparoo", tall: "preparoo-full", film: "preparoo", title: "Preparoo", sub: "CAT vertical launch", kind: "Motion work", year: 2026, ink: true, light: [[0, 4.2], [6.76, 9.06], [11.12, 60]], tallLight: [[0, 9.06], [11.12, 60]] },
  { tab: "Seek Discomfort", clip: "hero/seek", tall: "seek-full", film: "seek", title: "Seek Discomfort", sub: "The obsessed don't wait", kind: "Motion film", year: 2026, ink: true, light: true, lift: true },
  { tab: "Localhost", clip: "hero/nyc", tall: "nyc", film: "nyc", title: "Localhost", sub: "Life journal of Hardeep, New York", kind: "Vlog series", year: 2026 }
];

/* Photographs drifting round Who I am: file, angle, distance from the middle,
   tilt, size, strength. Uneven distances keep them off a circle. */
const RING = [
  ["qutub", 6, 426, 7, 118, 1], ["sikkim", 24, 496, -12, 84, .75], ["vinyl", 47, 389, 10, 104, .95], ["fred", 66, 482, -7, 78, .7],
  ["arweave-crew", 88, 382, 13, 108, .95], ["forest", 109, 460, -9, 96, .85], ["karan", 134, 396, 8, 92, .9], ["me", 160, 435, -10, 122, 1],
  ["flight", 183, 384, 12, 82, .85], ["trio", 205, 491, -6, 98, .8], ["desk", 226, 405, 9, 88, .9], ["zomaland", 252, 469, -13, 106, .85],
  ["ticket", 274, 376, 7, 90, .95], ["mirror", 296, 453, -9, 100, .85], ["ashish", 318, 393, 11, 86, .9], ["sanskar", 341, 509, -7, 90, .75]
];

/* Role, company, its site, its mark in photos/work, and when */
const JOBS = [
  ["Head of Growth", "Dhandha School", "https://www.dhandhaschool.com/", "dhandha.svg", "Now"],
  ["Content and Marketing", "Localhost", "https://localhosthq.com/", "localhost.svg"],
  ["Junior Video Editor Intern", "Perception Media", "https://www.instagram.com/weareperceptionmedia/", "perception.jpg"],
  ["Social Media Growth Intern", "Ambitio", "https://ambitio.club/", "ambitio.png"],
  ["Video Editor", "Zave.Penny", "https://zave.app/", "zave.svg"]
];

/* One wide card, then two rows of three */
const DOCS = ["seedhe-maut", "tanmay-bhat", "bhuvan-bam", "karan-aujla", "samay-raina", "arpit-bala", "satyajit-ray"];
const PROFILE = "https://www.instagram.com/subhratuhinn/";

/* Logo strip: file, name, height in pixels */
const LOGOS = [
  ["district.svg", "District", 23], ["urban-company.svg", "Urban Company", 25], ["preparoo.png", "Preparoo", 24], ["arweave-india.png", "Arweave India", 29], ["localhost.svg", "Localhost", 19],
  ["bluorng.png", "Bluorng", 27], ["brkthru.png", "Brkthru", 25], ["seek-discomfort.png", "Seek Discomfort", 15]
];

const SHELF = [
  ["Brands", ["district", "urban", "preparoo", "dezerv", "bluorng", "brkthru", "dfc", "khilwaad", "seek"]],
  ["Events", ["iaff", "arweave"]],
  ["Spec", ["openai", "nothing"]]
];

const EPISODES = ["nyc", "ep3", "ep2", "ep1", "iaff-localhost"];
/* The big film beside the words, then the sliding row, reels only */
const SCHOOL_LEAD = "dhandha";
const SCHOOL = ["launch", "internship", "startup", "podcast", "neysa", "tam", "dmart", "alta"];

/* The turntable asks this address what is playing on Tuhin's Spotify. Until it
   answers, the first record in mix.js is on the deck. */
const PLAYING = "https://subhratuhin-site.tuhin-visits.workers.dev/now";
const MIX = { name: "SUBHRAVERSE", href: "https://open.spotify.com/playlist/34Zxm0tvUUZ0s584kSlds0" };

/* Polaroids, one overlapping band, everyone met online first: file, who, nudge
   across, nudge down, turn, stacking order. A card with a high order lies on
   top of its neighbours. On a phone the band breaks into two rows of four. */
const POLAROIDS = [
  ["shamit", "Tuhin with Shamit", 0, 1.2, -4.5, 4], ["vortex", "Tuhin with Vortex", .3, .9, -6, 1], ["sumit", "Tuhin with Sumit at a concert", -.2, 0, 1.5, 2], ["tanishq", "Tuhin with Tanishq", 0, .5, 4, 3],
  ["ankush", "Tuhin with Ankush", 0, .3, .8, 5], ["yash", "Tuhin with Yash", -.8, 1, -4, 1], ["sanskar", "Tuhin with Sanskar", .3, .6, 6.5, 2], ["arweave-strip", "Arweave Day India lanyard, a photo booth strip and a handwritten note, April 2025", 0, 3.2, 10, 3]
];
