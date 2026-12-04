// src/data/videoProjects.js
// Video files and posters are stored in public/media/${id}.mp4 and public/media/${id}.jpg

export const videoCategories = ["All", "Animated Shorts", "Short-form", "AI UGC", "Clips", "Motion"];

export const videoProjects = [
  {
    id: "green-sahara",
    title: "The Green Sahara.",
    subtitle: "The Shift Ep. 01 · Animated short",
    category: "Animated Shorts",
    duration: 50,
    description:
      "An alternate-history documentary exploring the butterfly effect of a lush Sahara, directed with Google Flow, Google Veo 3, and 2.5D visual storytelling.",
    techniques: ["Google Flow", "Google Veo 3", "Remotion", "Visual storytelling", "ElevenLabs"],
    note: "Episode 1 of The Shift animated documentary series.",
  },
  {
    id: "the-shift-lake-peigneur",
    title: "The AMOC Shutdown.",
    subtitle: "The Shift · Animated short",
    category: "Animated Shorts",
    duration: 72,
    description:
      "A dramatic scientific exploration of the collapse of the Atlantic Meridional Overturning Circulation (AMOC) and its planetary climate repercussions, created with Google Flow, Veo 3, and Remotion.",
    techniques: ["Google Flow", "Google Veo 3", "Remotion", "Climate animation", "ElevenLabs"],
    note: "An animated scientific documentary short covering the AMOC tipping point.",
  },
  {
    id: "stranded-voice",
    title: "The Stranded Voice.",
    subtitle: "The Shift Ep. 08 · Animated short",
    category: "Animated Shorts",
    duration: 57,
    description:
      "A dramatic historical short recounting cosmonaut Vladimir Komarov’s final orbit and transmission, crafted with Google Flow, Google Veo 3, and atmospheric motion design.",
    techniques: ["Google Flow", "Google Veo 3", "Remotion", "Narrative pacing", "ElevenLabs"],
    note: "Episode 8 of The Shift animated documentary series.",
  },
  {
    id: "magnetic-poles",
    title: "The Pole Flip.",
    subtitle: "The Shift Ep. 13 · Animated short",
    category: "Animated Shorts",
    duration: 79,
    description:
      "A what-if scientific documentary exploring what happens if Earth's magnetic poles suddenly reverse, from weakened solar shielding and migrating wildlife disorientation to global grid collapse.",
    techniques: ["Google Flow", "Google Veo 3", "Remotion", "Visual storytelling", "ElevenLabs"],
    note: "Episode 13 of The Shift animated documentary series.",
  },
  {
    id: "no-more-moon",
    title: "No More Moon.",
    subtitle: "The Shift Ep. 15 · Animated short",
    category: "Animated Shorts",
    duration: 69,
    description:
      "An alternate-science documentary short tracing the catastrophic chain reaction of a lunar disappearance—shrinking ocean tides, disoriented nocturnal wildlife, and extreme climate whiplash.",
    techniques: ["Google Flow", "Google Veo 3", "Remotion", "Visual storytelling", "ElevenLabs"],
    note: "Episode 15 of The Shift animated documentary series.",
  },
  {
    id: "anker-maggo",
    title: "10% battery hook.",
    subtitle: "Anker 622 MagGo · AI UGC ad",
    category: "AI UGC",
    duration: 33,
    description:
      "An end-to-end AI UGC ad produced with Google Flow and Veo 3, featuring character identity lock, dual-temperature lighting, and kinetic word captions.",
    techniques: ["Google Flow", "Google Veo 3", "WhisperX", "Remotion", "AI UGC"],
    note: "An AI UGC advertising production study for Anker 622 MagGo.",
  },
  {
    id: "voxlearn-ugc",
    title: "Audiobooks on the go.",
    subtitle: "VoxLearn · AI UGC ad",
    category: "AI UGC",
    duration: 21,
    description:
      "A high-retention AI UGC creator advertisement demonstrating VoxLearn's core platform features with synchronized animated captions and mobile-first hooks.",
    techniques: ["AI UGC", "Product demonstration", "Short-form pacing", "Remotion"],
    note: "A mobile-first AI creator promotional video for VoxLearn.",
  },
  {
    id: "artery-mannequin-ugc",
    title: "Clear the arteries.",
    subtitle: "Wellness & Nutrition · AI UGC ad",
    category: "AI UGC",
    duration: 40,
    description:
      "A scroll-stopping AI UGC wellness reel pairing an attention-grabbing visual mannequin hook with a clean kitchen smoothie demonstration and synchronized kinetic captions.",
    techniques: ["AI UGC", "Visual hook", "Kinetic captions", "Short-form pacing", "Remotion"],
    note: "An AI UGC wellness advertisement study.",
  },
  {
    id: "clear-nootropic-ugc",
    title: "Beat the cortisol crash.",
    subtitle: "Adaptogen Nootropic · AI UGC ad",
    category: "AI UGC",
    duration: 48,
    description:
      "A cinematic AI UGC supplement commercial contrasting afternoon burnout with calm, steady focus, featuring a glowing 3D capsule breakdown and story-driven captioning.",
    techniques: ["AI UGC", "Cinematic pacing", "Product visual", "Kinetic captions", "Remotion"],
    note: "An AI UGC nootropic supplement commercial study.",
  },
  {
    id: "horse-steam-brush-ugc",
    title: "Barn shedding hack.",
    subtitle: "Horse Steam Brush · AI UGC ad",
    category: "AI UGC",
    duration: 30,
    description:
      "A creator-style AI UGC product ad demonstrating a misting horse grooming brush in a sunlit barn, combining authentic lifestyle framing, close-up product demos, and punchy captions.",
    techniques: ["AI UGC", "Product demonstration", "Lifestyle framing", "Short-form pacing"],
    note: "An AI UGC equestrian grooming product study.",
  },
  {
    id: "sofa-sliders",
    title: "Glide heavy furniture.",
    subtitle: "Furniture Store · Short-form promo",
    category: "Short-form",
    duration: 39,
    description:
      "A high-retention promotional reel for home furniture sliders, featuring visual callouts, dynamic pacing, and kinetic captioning.",
    techniques: ["Short-form pacing", "Visual callouts", "Kinetic captions", "Remotion"],
    note: "Promotional short-form social video produced for a furniture brand.",
  },
  {
    id: "sofa-review-1",
    title: "Modular comfort.",
    subtitle: "Furniture Store · Product review",
    category: "Short-form",
    duration: 51,
    description:
      "A customer-focused product review breakdown demonstrating modular sofa features, comfort, and fabric durability with high-engagement captioning.",
    techniques: ["Product review", "Caption styling", "Vertical reframing", "Remotion"],
    note: "Promotional product review video produced for a furniture brand.",
  },
  {
    id: "sofa-review-2",
    title: "Scratch-resistant test.",
    subtitle: "Furniture Store · Feature spotlight",
    category: "Short-form",
    duration: 16,
    description:
      "A punchy, 16-second social clip highlighting pet-friendly, scratch-resistant sofa fabric with zoom cuts and bold on-screen callouts.",
    techniques: ["Feature spotlight", "Quick cuts", "Mobile-first pacing"],
    note: "Promotional social video produced for a furniture brand.",
  },
  {
    id: "luxury-rugs",
    title: "Luxury large rugs.",
    subtitle: "Furniture Store · Product spotlight",
    category: "Short-form",
    duration: 34,
    description:
      "A promotional showroom walkthrough highlighting ornate large area rugs with bold price hooks, dynamic word-highlighted captions, and close-up fabric detail cuts.",
    techniques: ["Short-form pacing", "Caption styling", "Price hook", "Vertical reframing"],
    note: "Promotional short-form social video produced for a furniture brand.",
  },
  {
    id: "recliner-sofa-offer",
    title: "Recliner sofa offer.",
    subtitle: "Furniture Store · Showroom promo",
    category: "Short-form",
    duration: 18,
    description:
      "A fast-paced 18-second showroom promotional reel spotlighting a recliner sofa deal with punchy opening text, kinetic blue-highlighted captions, and tight cuts.",
    techniques: ["Promotional reel", "Quick cuts", "Kinetic captions", "Mobile-first pacing"],
    note: "Promotional short-form social video produced for a furniture brand.",
  },
  {
    id: "three-recliners-sofa",
    title: "3 recliners in one sofa.",
    subtitle: "Furniture Store · Feature walkthrough",
    category: "Short-form",
    duration: 23,
    description:
      "A feature-focused showroom reel showcasing a multi-recliner sofa with LED underglow, hidden armrest storage, wireless charging, and synchronized promotional captions.",
    techniques: ["Feature walkthrough", "Kinetic captions", "Showroom editing", "Vertical framing"],
    note: "Promotional short-form social video produced for a furniture brand.",
  },
  {
    id: "akon",
    title: "A smaller circle.",
    subtitle: "Akon · Podcast clip",
    category: "Clips",
    duration: 24,
    description:
      "A conversation shaped into a focused short, with speaker cuts, bold captions, and a clear opening hook.",
    techniques: ["Clip selection", "Caption styling", "Vertical reframing"],
    note: "An independent editing study using an excerpt from the BILF podcast. No client relationship or endorsement implied.",
  },
  {
    id: "electric-cars",
    title: "The sound of electric cars.",
    subtitle: "Animated explainer",
    category: "Motion",
    duration: 60,
    description:
      "An explainer built around kinetic type, animated diagrams, and a visual rhythm that follows the narration.",
    techniques: ["Kinetic typography", "Visual storytelling", "Sound & motion"],
    note: "A personal motion design study, exploring a visual approach to an explanatory story.",
  },
  {
    id: "deep-blue",
    title: "When the machine won.",
    subtitle: "Deep Blue · Collage explainer",
    category: "Motion",
    duration: 37,
    description:
      "Paper textures, archival cutouts, and animated headlines turn a chess story into a short visual narrative.",
    techniques: ["Collage animation", "Narrative pacing", "Text animation"],
    note: "A personal editorial motion study, exploring a paper-collage style.",
  },
  {
    id: "akon-paycheck",
    title: "First check. Already gone.",
    subtitle: "Akon’s Paycheck · Podcast clip",
    category: "Clips",
    duration: 24,
    description:
      "A podcast moment about a first paycheck, shaped with speaker cuts, a bold opening headline, and timed caption emphasis.",
    techniques: ["Podcast clipping", "Opening hook", "Caption emphasis"],
    note: "An independent editing study using an excerpt from the BILF podcast. No client relationship or endorsement implied.",
  },
  {
    id: "kevin-hart",
    title: "Show up. Put in the work.",
    subtitle: "Kevin Hart · Short-form edit",
    category: "Short-form",
    duration: 30,
    description:
      "A direct, caption-led edit that uses tight framing and word emphasis to carry a motivational moment.",
    techniques: ["Short-form pacing", "Word emphasis", "Vertical framing"],
    note: "An independent editing study using existing footage. No client relationship or endorsement implied.",
  },
  {
    id: "voxlearn",
    title: "From pages to podcasts.",
    subtitle: "VoxLearn · Product promo concept",
    category: "Motion",
    duration: 20,
    landscape: true,
    description:
      "A short product promo concept combining interface scenes, type animation, and transitions to introduce an idea.",
    techniques: ["Product storytelling", "Interface animation", "Transitions"],
    note: "A portfolio promo concept. Presented as a motion graphics study, not a commissioned campaign.",
  },
  {
    id: "voynich",
    title: "A mystery in every page.",
    subtitle: "Voynich manuscript · Visual story",
    category: "Motion",
    duration: 47,
    description:
      "Layered paper, illustrated cutouts, and moving compositions give a mysterious manuscript a tactile visual world.",
    techniques: ["Animated collage", "Visual narrative", "Compositing"],
    note: "A personal editorial animation study.",
  },
  {
    id: "puzzle",
    title: "The puzzle mindset.",
    subtitle: "Russell Brunson · Short-form edit",
    category: "Short-form",
    duration: 55,
    description:
      "A talking-head edit with changing crops, caption emphasis, and graphic accents that support the speaker’s point.",
    techniques: ["Talking-head editing", "Dynamic captions", "Graphic accents"],
    note: "An independent editing study using existing footage. No client relationship or endorsement implied.",
  },
  {
    id: "miyagi",
    title: "The Miyagi method.",
    subtitle: "Russell Brunson · Retention short",
    category: "Short-form",
    duration: 44,
    description:
      "A talking-head story supported by movie cutaways, picture-in-picture framing, and emphasized captions that connect the lesson to the visuals.",
    techniques: ["B-roll cutaways", "Picture-in-picture", "Caption timing"],
    note: "An independent editing study using existing footage. No client relationship or endorsement implied.",
  },
  {
    id: "chris",
    title: "The price of success.",
    subtitle: "Chris Williamson · Podcast clip",
    category: "Clips",
    duration: 14,
    description:
      "A concise podcast moment, reframed for vertical viewing with restrained typography and highlighted key words.",
    techniques: ["Podcast clipping", "Caption timing", "Vertical reframing"],
    note: "An independent editing study using existing footage. No client relationship or endorsement implied.",
  },
  {
    id: "break-the-pattern",
    title: "Break the pattern.",
    subtitle: "Typography & geometric motion study",
    category: "Motion",
    duration: 15,
    landscape: true,
    description:
      "Bold blue typography and geometric forms explore disruption through changing patterns and animated compositions.",
    techniques: ["Kinetic typography", "Geometric animation", "Transitions"],
    note: "A personal motion design study.",
  },
  {
    id: "hairpeps-ugc",
    title: "HairPeps UGC.",
    subtitle: "HairPeps · AI UGC ad",
    category: "AI UGC",
    duration: 26,
    description:
      "An AI UGC product-ad study built around close-up demonstrations and a vertical, creator-style presentation.",
    techniques: [
      "Product demonstration",
      "Short-form pacing",
      "Vertical editing",
    ],
    note: "A portfolio advertising study. No client relationship or endorsement implied.",
  },
  {
    id: "make-it-move",
    title: "Make it move.",
    subtitle: "Type, shape & rhythm · Motion study",
    category: "Motion",
    duration: 15,
    landscape: true,
    description:
      "Oversized type, orbiting shapes, and graphic transitions explore movement with a restrained black, cream, and red palette.",
    techniques: [
      "Kinetic typography",
      "Shape animation",
      "Graphic transitions",
    ],
    note: "A personal motion design study.",
  },
  {
    id: "mini-humidifier",
    title: "Room for the little things.",
    subtitle: "Mini humidifier · AI UGC ad",
    category: "AI UGC",
    duration: 15,
    description:
      "An AI UGC product-ad study combining a bedside demonstration, on-screen headlines, and captions in a vertical format.",
    techniques: [
      "Product storytelling",
      "On-screen typography",
      "Caption styling",
    ],
    note: "A portfolio product-ad concept, presented as an editing study rather than a commissioned campaign.",
  },
];
