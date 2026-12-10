/**
 * PORTFOLIO CONFIGURATION: SUSHANT GONAKA
 * Craft-first showcase balancing Sushant's shooting, POV, product graphics,
 * multi-format capability, and @sakemuraa After Effects edits.
 */
export const PORTFOLIO_CONFIG = {
  editor: {
    name: "Sushant Gonaka",
    monogram: "SG",
    avatar: "./assets/profile/sushant-face.jpg",
    role: "Video Editor & Content Shooter",
    availability: "Open for Video Editor & Shoot Roles",
    location: "Mumbai · Remote & On-Site",
    headline: "Visual storytelling built for short-form and beyond.",
    subheadline:
      "I'm Sushant Gonaka, a video editor and content shooter with 2 years of experience in Adobe After Effects. My main focus is 9:16 Reels & Shorts, and I also shoot and edit 16:9 YouTube videos, 4:5 social ads, motorcycle POV, and brand content.",
    email: "sushantgonaka@gmail.com",
    resumeUrl: "./resume.html",
    socials: [
      { label: "Own Page (@sakemuraa)", url: "https://www.instagram.com/sakemuraa" }
    ]
  },

  metrics: [
    { value: "9:16 + 16:9", label: "Primary 9:16 · Multi-Format Ready" },
    { value: "Shoot + Edit", label: "On-Set Recording & Post-Production" },
    { value: "2+ Yrs", label: "Adobe After Effects Experience" },
    { value: "4 Niches", label: "Moto POV, Product, Shoots & Anime/VFX" }
  ],

  editingFocus: [
    "9:16 Short-form (Core)",
    "Video Shooting & Framing",
    "16:9 & Multi-Format Content",
    "Motorcycle & POV Edits",
    "Product Content & Reviews",
    "Anime & Velocity Edits",
    "Adobe After Effects"
  ],

  featuredShowreel: {
    id: "showreel-sushant",
    title: "Sushant Gonaka: Selected Craft",
    duration: "6 Highlights",
    fps: "After Effects",
    aspect: "9:16",
    summary:
      "Highlights across Sushant Gonaka's editing and shooting work: motorcycle POV pacing, D-Log M color grading, After Effects velocity edits, product spec graphics, and on-set shoots.",
    slides: [
      {
        image: "./assets/reels/reel-3-aksh.jpg",
        label: "Official Brand Reel · OnePlus (@akshyadavvv)",
        reelId: "reel-aksh-3"
      },
      {
        image: "./assets/reels/reel-1-aksh.jpg",
        label: "Official Brand Reel · Jawa / Yezdi",
        reelId: "reel-aksh-1"
      },
      {
        image: "./assets/reels/shoot-2-DavSHQHKMoN.jpg",
        label: "Official Brand Shoot + Edit · Kapiva",
        reelId: "shoot-kapiva"
      },
      {
        image: "./assets/reels/reel-4-thatredride.jpg",
        label: "Motorcycle POV & Rhythm · @thatredride",
        reelId: "reel-thatredride"
      },
      {
        image: "./assets/reels/grade-final-sunset.jpg",
        label: "D-Log M to Rec.709 Grade · Color Pass",
        scrollTo: "#craft"
      },
      {
        image: "./assets/reels/sakemuraa-1-CgHz18TDexP.jpg",
        label: "Anime Velocity & Beat-Sync · @sakemuraa",
        reelId: "sakemuraa-anya"
      }
    ]
  },

  categories: [
    { id: "featured", label: "Featured Mix (6)" },
    { id: "product", label: "Brand & Product (3)" },
    { id: "shoot", label: "Shot & Edited (6)" },
    { id: "motorcycle", label: "Motorcycle & POV (2)" },
    { id: "anime", label: "Anime & VFX (2)" },
    { id: "all", label: "All Works (11)" }
  ],

  reels: [
    {
      id: "reel-aksh-3",
      title: "OnePlus Smartphone: Official Brand Reel",
      client: "Shot & Edited · Official Brand-Sponsored Reel (@akshyadavvv)",
      category: "product",
      categoryLabel: "Official Brand Shoot + Edit",
      featured: true,
      duration: "Reel",
      metricBadge: "SHOOT + BRAND",
      retentionBadge: "OnePlus",
      roles: ["On-Set Shooting", "Talking-Head Cut", "CTA Graphics"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/reel-3-aksh.jpg",
      hookNote:
        "Shot and edited as an official brand-sponsored reel for OnePlus & @akshyadavvv, framing the handset front-and-center with high-contrast CTA banners ('CHECK IT OUT!').",
      pacingNote:
        "Tightly paced talking-head cuts with punchy product reveals and bottom-safe retail callouts.",
      result: "Official OnePlus brand-sponsored shoot + edit published on @akshyadavvv.",
      videoUrl: "https://www.instagram.com/akshyadavvv/reel/DW6f4WHinwX/",
      externalUrl: "https://www.instagram.com/akshyadavvv/reel/DW6f4WHinwX/"
    },
    {
      id: "reel-aksh-1",
      title: "Jawa / Yezdi Adventure: Spec Graphics",
      client: "Shot & Edited · Official Brand-Sponsored Reel (@akshyadavvv)",
      category: "product",
      categoryLabel: "Official Brand Shoot + Edit",
      featured: true,
      duration: "Reel",
      metricBadge: "SHOOT + BRAND",
      retentionBadge: "Jawa / Yezdi",
      roles: ["On-Set Shooting", "Spec Callout Graphics", "After Effects"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/reel-1-aksh.jpg",
      hookNote:
        "Shot and edited as an official brand-sponsored reel for Jawa / Yezdi & @akshyadavvv, featuring custom spec callouts (334cc, 29.6 PS, 29.8 Nm) and clean 9:16 branding.",
      pacingNote:
        "Combines on-location showroom shooting with animated motorcycle spec badges and location lower-third.",
      result: "Official Jawa / Yezdi brand-sponsored shoot + edit published on @akshyadavvv.",
      videoUrl: "https://www.instagram.com/akshyadavvv/reel/DfUNMUMN5Sf/",
      externalUrl: "https://www.instagram.com/akshyadavvv/reel/DfUNMUMN5Sf/"
    },
    {
      id: "shoot-kapiva",
      title: "Kapiva Gold Resin: Official Brand Reel",
      client: "Shot & Edited · Official Brand-Sponsored Reel (@akshyadavvv)",
      category: "shoot",
      categoryLabel: "Official Brand Shoot + Edit",
      featured: true,
      duration: "Reel",
      metricBadge: "SHOOT + BRAND",
      retentionBadge: "Brand Sponsored",
      roles: ["On-Set Shooting", "Product Framing", "After Effects"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/shoot-2-DavSHQHKMoN.jpg",
      hookNote:
        "Official brand-sponsored reel for Kapiva shot with clean tabletop product lighting and creator framing, then edited with benefit callouts and warm rim highlights.",
      pacingNote:
        "Tight talking-head rhythm paired with close-up product B-roll and clear mobile typography.",
      result: "Official Kapiva brand-sponsored shoot + edit published on @akshyadavvv.",
      videoUrl: "https://www.instagram.com/reel/DavSHQHKMoN/",
      externalUrl: "https://www.instagram.com/reel/DavSHQHKMoN/"
    },
    {
      id: "reel-aksh-2",
      title: "Minus One City Denim: Official Brand Reel",
      client: "Official Brand-Sponsored Reel · Minus One Denim (@akshyadavvv)",
      category: "product",
      categoryLabel: "Official Brand Reel · Apparel",
      featured: false,
      duration: "Reel",
      metricBadge: "BRAND REEL",
      retentionBadge: "Motion Callouts",
      roles: ["Product Reel Edit", "Feature Icons & Copy", "After Effects"],
      tools: ["Adobe After Effects"],
      thumbnail: "./assets/reels/reel-2-aksh.jpg",
      hookNote:
        "Official brand-sponsored reel for Minus One City Denim pairing lifestyle motorcycle shots with structured fabric & fit callout overlays.",
      pacingNote:
        "Balanced 9:16 split composition keeping the rider clear on the right while feature callouts stay readable in the safe zone.",
      result: "Published official brand-sponsored reel on @akshyadavvv. Watch in the embed or open directly on Instagram.",
      videoUrl: "https://www.instagram.com/akshyadavvv/reel/DbdRJbJtFGT/",
      externalUrl: "https://www.instagram.com/akshyadavvv/reel/DbdRJbJtFGT/"
    },
    {
      id: "reel-thatredride",
      title: "Daylight Group Ride: Motorcycle POV",
      client: "Client: Shantanu Gonaka (@thatredride)",
      category: "motorcycle",
      categoryLabel: "POV Pacing & Rhythm",
      featured: true,
      duration: "Reel",
      metricBadge: "POV + RHYTHM",
      retentionBadge: "After Effects",
      roles: ["Motorcycle POV Edit", "Speed & Rhythm", "After Effects"],
      tools: ["Adobe After Effects"],
      thumbnail: "./assets/reels/reel-4-thatredride.jpg",
      hookNote:
        "First-person handlebar POV footage capturing group riding motion blur, twin analog gauges, and open-road speed.",
      pacingNote:
        "Audio-synced cuts emphasizing riding momentum and immersive first-person perspective.",
      result: "Published reel on @thatredride. Watch directly in the player or open on Instagram.",
      videoUrl: "https://www.instagram.com/thatredride/reel/DRNP_6lDOoD/",
      externalUrl: "https://www.instagram.com/thatredride/reel/DRNP_6lDOoD/"
    },
    {
      id: "sakemuraa-anya",
      title: "Spy × Family: Velocity & Beat-Sync",
      client: "Own Page: @sakemuraa (Sushant Gonaka)",
      category: "anime",
      categoryLabel: "Anime VFX · @sakemuraa",
      featured: true,
      duration: "Reel",
      metricBadge: "ANIME VFX",
      retentionBadge: "282 Likes",
      roles: ["Velocity / Time Remap", "Beat-Sync Cut", "After Effects"],
      tools: ["Adobe After Effects"],
      thumbnail: "./assets/reels/sakemuraa-1-CgHz18TDexP.jpg",
      hookNote:
        "Personal After Effects edit cut to 'One Kiss X I Was Never There', showcasing smooth graph-editor velocity curves and crisp frame transitions.",
      pacingNote:
        "Tightly synced to percussion hits with clean anime framing and subtle motion polish.",
      result: "Published on @sakemuraa. Watch inside the modal or open on Instagram.",
      videoUrl: "https://www.instagram.com/reel/CgHz18TDexP/",
      externalUrl: "https://www.instagram.com/reel/CgHz18TDexP/"
    },
    {
      id: "reel-post-feature",
      title: "Night Street Ride: Low-Light POV",
      client: "Client: Shantanu Gonaka",
      category: "motorcycle",
      categoryLabel: "Night POV & Contrast",
      featured: true,
      duration: "Reel / Post",
      metricBadge: "NIGHT POV",
      retentionBadge: "Color & Mood",
      roles: ["POV Storytelling", "Color & Contrast", "After Effects"],
      tools: ["Adobe After Effects"],
      thumbnail: "./assets/reels/reel-5-shantanu.jpg",
      hookNote:
        "Night riding POV highlighting headlight beam contrast, instrument cluster details, and street-level speed.",
      pacingNote:
        "Paced around ambient exhaust audio and smooth transitions through low-light city riding clips.",
      result: "Published edit on Instagram. Watch in the embed or open directly on Instagram.",
      videoUrl: "https://www.instagram.com/p/DU8H7PajLDH/",
      externalUrl: "https://www.instagram.com/p/DU8H7PajLDH/"
    },
    {
      id: "shoot-boots",
      title: "Know Your Ride #03: Eego Italy Riding Boots",
      client: "Shot & Edited · Aksh Yadav's Know Your Ride Series (@akshyadavvv)",
      category: "shoot",
      categoryLabel: "Know Your Ride Series · Shoot + Edit",
      featured: false,
      duration: "Reel",
      metricBadge: "SHOOT + SPLIT",
      retentionBadge: "1,320 Likes",
      roles: ["On-Set Shooting", "Comparison Edit", "After Effects"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/shoot-3-DZ42tNKK9A0.jpg",
      hookNote:
        "Recorded and edited for Aksh Yadav's Know Your Ride series, opening outdoors with a direct 'Stop Using Sneakers' pattern-break hook.",
      pacingNote:
        "Split comparison framing (Regular Sneakers vs. Riding Boots) with crisp spec badges.",
      result: "Published in Aksh Yadav's Know Your Ride series (@akshyadavvv).",
      videoUrl: "https://www.instagram.com/reel/DZ42tNKK9A0/",
      externalUrl: "https://www.instagram.com/reel/DZ42tNKK9A0/"
    },
    {
      id: "sakemuraa-robin",
      title: "Stranger Things: Beat-Sync & Flow",
      client: "Own Page: @sakemuraa (Sushant Gonaka)",
      category: "anime",
      categoryLabel: "VFX & Beat Sync · @sakemuraa",
      featured: false,
      duration: "Reel",
      metricBadge: "BEAT SYNC",
      retentionBadge: "After Effects",
      roles: ["After Effects Edit", "Speed Curves", "Visual Flow"],
      tools: ["Adobe After Effects"],
      thumbnail: "./assets/reels/sakemuraa-2-Ch2p6dcPLAy.jpg",
      hookNote:
        "Edited on @sakemuraa to 'Under The Influence', blending smooth optical-flow ramps with punchy beat transitions.",
      pacingNote:
        "Shows audio-reactive timing and graph-editor pacing skills applied across Sushant's commercial work.",
      result: "Published on @sakemuraa. Watch inside the modal or open on Instagram.",
      videoUrl: "https://www.instagram.com/reel/Ch2p6dcPLAy/",
      externalUrl: "https://www.instagram.com/reel/Ch2p6dcPLAy/"
    },
    {
      id: "shoot-aux-lights",
      title: "Know Your Ride #07: Aux Light Filters",
      client: "Shot & Edited · Aksh Yadav's Know Your Ride Series (@akshyadavvv)",
      category: "shoot",
      categoryLabel: "Know Your Ride Series · Shoot + Edit",
      featured: false,
      duration: "Reel",
      metricBadge: "SHOOT + EDIT",
      retentionBadge: "Series Episode",
      roles: ["On-Set Shooting", "Short-Form Edit", "Graphic Callouts"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/shoot-1-DfIQetOt4gO.jpg",
      hookNote:
        "Recorded on location for Aksh Yadav's Know Your Ride series, framing bike auxiliary light filters clearly before cutting a bold hook around city vs. highway visibility.",
      pacingNote:
        "Combines practical on-bike A-roll shooting with Black / Amber / Clear comparison overlays.",
      result: "Published in Aksh Yadav's Know Your Ride series (@akshyadavvv).",
      videoUrl: "https://www.instagram.com/reel/DfIQetOt4gO/",
      externalUrl: "https://www.instagram.com/reel/DfIQetOt4gO/"
    },
    {
      id: "shoot-liquimoly",
      title: "Know Your Ride #01: Liqui Moly 4T Additive",
      client: "Shot & Edited · Aksh Yadav's Know Your Ride Series (@akshyadavvv)",
      category: "shoot",
      categoryLabel: "Know Your Ride Series · Shoot + Edit",
      featured: false,
      duration: "Reel",
      metricBadge: "SHOOT + EDIT",
      retentionBadge: "2,165 Likes",
      roles: ["On-Set Shooting", "Product Demo Cut", "After Effects"],
      tools: ["Camera Shooting", "Adobe After Effects"],
      thumbnail: "./assets/reels/shoot-4-DZao94PohzH.jpg",
      hookNote:
        "Recorded at a fuel station on location for Aksh Yadav's Know Your Ride series with the Royal Enfield Himalayan, framing both creator delivery and bottle close-ups.",
      pacingNote:
        "Step-by-step 'How to Use' visual breakdown and benefit checklist keeping viewer retention high.",
      result: "Published in Aksh Yadav's Know Your Ride series (@akshyadavvv).",
      videoUrl: "https://www.instagram.com/reel/DZao94PohzH/",
      externalUrl: "https://www.instagram.com/reel/DZao94PohzH/"
    }
  ],

  timelineSegments: [
    {
      id: "hook",
      range: "0:00 to 0:03",
      title: "Scroll-Stop Hook",
      retention: "Opening 3s",
      description:
        "Open immediately on movement, whether a product reveal, motorcycle exhaust/POV launch, or anime beat drop, paired with snappy After Effects scale and position easing.",
      techniques: ["Impact Opening", "Graph-Editor Easing", "SFX Riser", "Clean 9:16 Framing"],
      activeTracks: ["V3", "V2", "V1", "A1"]
    },
    {
      id: "interrupt",
      range: "0:03 to 0:15",
      title: "Visual Storytelling & Flow",
      retention: "Mid-Cut Flow",
      description:
        "Keep momentum high using match cuts, directional whip transitions, and speed-ramped B-roll so every shot carries into the next smoothly.",
      techniques: ["Speed Ramping", "Motion Blur", "Match Cuts", "Product Callouts"],
      activeTracks: ["V3", "V2", "V1", "A2"]
    },
    {
      id: "escalation",
      range: "0:15 to 0:30",
      title: "Beat Sync & Energy Shift",
      retention: "Peak Pacing",
      description:
        "Align visual cuts tightly to percussion hits and bass drops, layering subtle camera shake, glow accents, or POV perspective shifts.",
      techniques: ["Beat-Synced Cuts", "Camera Shake", "POV Pacing", "Audio Layering"],
      activeTracks: ["V2", "V1", "A1", "A2"]
    },
    {
      id: "payoff",
      range: "0:30 to End",
      title: "Clean Payoff & Replay Loop",
      retention: "Loop Ready",
      description:
        "Finish cleanly on the hero product shot, riding climax, or final anime frame, avoiding dead air so viewers naturally rewatch.",
      techniques: ["Loop Transition", "Hero End Frame", "Safe-Zone Check", "Multi-Format Export"],
      activeTracks: ["V3", "V1", "A1", "A2"]
    }
  ],

  toolkit: [
    { name: "Adobe After Effects", tag: "Primary Tool · 2 Years Personal Experience" },
    { name: "Video Shooting & Framing", tag: "On-Set Recording for Creators & Products" },
    { name: "Motion & Speed Ramping", tag: "Graph Editor Curves, Velocity & Flow" },
    { name: "Multi-Format Delivery", tag: "9:16 Reels Primary + 16:9 YouTube & 4:5 Ads" }
  ],

  workflowSpecs: [
    {
      label: "Primary Focus",
      value: "9:16 Vertical Reels, YouTube Shorts & Social Content (Majority Expertise)"
    },
    {
      label: "Other Formats",
      value: "Also available for 16:9 YouTube videos, 4:5 feed ads, event & brand promos"
    },
    {
      label: "Production",
      value: "Can handle both on-set video shooting (recording) and post-production editing"
    },
    {
      label: "Location",
      value: "Based in Mumbai · Available for Remote Editing & Local On-Site Shoots"
    }
  ],

  experience: [
    {
      period: "Official Brand-Sponsored Reels & Shoots",
      role: "Brand Collaborations & Aksh Yadav's Know Your Ride Series",
      company: "Aksh Yadav (@akshyadavvv)",
      summary:
        "Shot and edited official brand-sponsored reels for OnePlus, Jawa / Yezdi, and Kapiva (plus edited Minus One Denim), alongside multiple episodes of Aksh Yadav's Know Your Ride series."
    },
    {
      period: "Motorcycle & POV Reels",
      role: "First-Person POV & Riding Story Edits",
      company: "Shantanu Gonaka (@thatredride)",
      summary:
        "Edited motorcycle POV rides and night street reels focused on speed perception, D-Log M color recovery, exhaust/audio timing, and motion flow."
    },
    {
      period: "Anime & VFX Edits (@sakemuraa)",
      role: "Personal Instagram Editing Page",
      company: "instagram.com/sakemuraa",
      summary:
        "2 years of sharpening After Effects timing, velocity curves, compositing, and beat-synced storytelling, skills now applied across commercial and creator video work."
    }
  ]
};
