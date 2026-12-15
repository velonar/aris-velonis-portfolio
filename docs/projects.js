// The first image introduces a project. Subsequent groups follow the design process.
const projects = [
  {
    slug: "the-names-we-pass", name: "The Names We Pass", field: "AI filmmaking", independent: true,
    byline: "Co-founder, AI film director and editor", format: "Short documentaries in Greek · YouTube, Instagram, Facebook and TikTok",
    cover: ["the-names-we-pass.svg", "The Names We Pass wordmark in black and blue", 340, 434],
    channel: "https://www.youtube.com/@TheNamesWePass",
    text: [
      "I co-founded The Names We Pass to tell the stories behind street signs and landmarks. A street named after Maria Callas led us to her last years in Paris. A staircase in Thessaloniki led us back to a prison.",
      "I direct each episode from storyboard to final cut. Photographs and written accounts guide the architecture, clothing and faces. The scenes shown here are AI reconstructions of real places and events."
    ],
    films: [
      {
        id: "white-tower", title: "The White Tower", youtube: "hrZuXU8Nxa8",
        duration: "0:10", section: "Opening sequence", poster: "tower-construction.webp",
        topic: "One staircase, two eras",
        method: "I built the two climbs as separate shots. I kept the camera behind both figures and followed them upwards, then changed the light, clothes and camera distance. The edit takes us across centuries.",
        note: "Watch the space around the two figures. I put the camera just behind the prisoner’s bare feet. When a visitor climbs the same stairs in trainers, the frame opens up. By the time we see the horizon, we know what the climb means today.",
        stills: [
          ["tower-ascent.webp", "A prisoner’s bare feet on the dark staircase", 840, 1493],
          ["tower-visitor.webp", "A visitor climbing the lit staircase in trainers", 840, 1493]
        ]
      },
      {
        id: "maria-callas", title: "Maria Callas", youtube: "5RmrBmtjq1M",
        duration: "0:14", section: "Closing sequence", poster: "callas-stage.webp",
        topic: "A private gesture on a public stage",
        method: "I used portraits from different periods of Callas’s life to guide her likeness. The shape of her brows and the line of her profile help us recognise her as the framing, light and colour change.",
        note: "At her Paris window, Callas draws a white curtain. On stage, her hand meets red velvet. I repeated the gesture so that when the narrator names her last tragic heroine, we’re already thinking of Maria herself.",
        stills: [
          ["callas-window.webp", "Maria Callas looking out between pale curtains in Paris", 840, 1493],
          ["callas-stage.webp", "Callas in a black dress with one hand on the red stage curtain", 840, 1078]
        ]
      },
      {
        id: "asyrmatos", title: "Asyrmatos", youtube: "3tH_KD0DUDc",
        duration: "0:13", section: "Closing sequence", poster: "asyrmatos-boy.webp",
        topic: "One face in a crowd",
        method: "For the tavern shot, I asked for a single blink and quiet breathing. I kept the wooden window dividers fixed and the camera inside. A shifting frame or a row of identical smiles would have broken the illusion.",
        note: "I opened the film with the neighbours pressed against a tavern window. In the closing seconds I return to that image, then cut closer to a boy’s face. Only after we’ve followed his gaze do I show the musicians inside.",
        stills: [
          ["asyrmatos-crowd.webp", "Neighbours looking through the panes of a tavern window", 840, 1493],
          ["asyrmatos-boy.webp", "A boy smiling through the window frame", 840, 1493]
        ]
      }
    ],
    groups: [
      { title: "Reconstructing the White Tower", layout: "episodes reconstructions",
        body: "How do you make a building recognisable across centuries? Before I animate a shot, I check the silhouette and the shoreline against reference images. Then I decide which details should change with time.",
        captions: [
          ["Scale", "The scaffolding breaks up the familiar outline. I placed workers at the foot of the tower so the viewer can judge its size."],
          ["Continuity", "The proportions of the tower stay fixed. Gardens, traffic and the edge of the water tell us we’ve moved forward in time."],
          ["Point of view", "The voiceover promises a view. I save the open horizon for the moment we reach the roof, after the tight framing of the staircase."]
        ],
        images: [["tower-construction.webp", "AI reconstruction of the tower under construction beside the sea", 840, 1493], ["tower-gardens.webp", "AI reconstruction of the White Tower overlooking the waterfront gardens", 840, 1493], ["tower-view.webp", "AI reconstruction of a visitor looking out from the tower towards the sea", 840, 1493]] }
    ]
  },
  {
    slug: "export-guide", name: "Export Guide", field: "Editorial design", client: true,
    byline: "Greek Ministry of the Interior", format: "Regional tour brochure, A4, 2026",
    cover: ["guide.jpg", "Three copies of the export guide with a map of northern Greece on the cover", 1740, 2028],
    text: [
      "I designed this guide for the Ministry’s visits to the 16 prefectures of Macedonia and Thrace. It brings together export advice, funding programmes and regional data for local businesses.",
      "On the cover, red dots mark the tour stops against the blue of the Aegean."
    ],
    groups: [
      { title: "Finding the right page", layout: "spread",
        body: "I paired each of the 11 section titles with a short description in the contents. A blue column makes the page numbers easy to scan. For the ten export steps, I reversed the colours and used large blue numbers to carry the sequence across the spread.",
        images: [["steps-a.png", "Enterprise Greece, the first five steps to exporting", 1740, 2460], ["steps-b.png", "Export steps six to ten with photographs of air, sea and rail freight", 1740, 2460]] },
      { title: "Across the fold", layout: "wide",
        body: "I ran one photograph across the maritime spread. On the left I faded the image behind the text. On the right I let the ship fill the page.",
        images: [["maritime.jpg", "Open guide showing the maritime spread and a container ship in port", 2510, 1570]] },
      { title: "Regional data", layout: "spread blue",
        body: "A single red bar picks out Macedonia and Thrace in the national comparison. On the facing page, I placed each region’s employment chart beside its paragraph. Readers can compare the charts down the page or read across for context.",
        images: [["data-a.png", "National comparison with Macedonia and Thrace highlighted in red", 1146, 1620], ["data-b.png", "Regional employment charts set beside the corresponding text", 1146, 1620]] }
    ]
  },
  {
    slug: "milanos", name: "Milanos", field: "Visual identity", client: true,
    byline: "Tile and bathroom showroom", format: "Wordmark and stationery",
    cover: ["milanos.jpg", "Black Milanos business cards stacked on cream marble", 1800, 1550],
    text: [
      "Milanos has supplied tiles and bathroom fittings in Thessaloniki since 1983. I wanted the name to feel as precise as the joints between two tiles.",
      "For the client presentation, I tested three wordmarks on the same shopfront, business card and invoice. That let me compare the spacing at three very different scales."
    ],
    groups: [
      { title: "Wordmark studies", layout: "marks",
        body: "I started with compact lettering, tried wider letterforms and then opened up the spacing. In the third version the crossbar of the A stops just short of the left stroke.",
        images: [["compact.png", "Milanos in compact lettering", 1100, 619], ["wide.png", "Milanos with wider letterforms", 1100, 619], ["spaced.png", "Milanos with open spacing", 1100, 619]] },
      { title: "Above the door", layout: "shop",
        body: "I chose the third wordmark and paired it with the line from the second proposal to keep the founding year alongside the name.",
        images: [["shopfront.jpg", "The illuminated wordmark on the Milanos shopfront", 1650, 824], ["wordmark.png", "Final Milanos wordmark with the line Curated Surfaces and Bath Since 1983", 2260, 754]] }
    ]
  },
  {
    slug: "genesis-2-0", name: "Genesis 2.0", field: "Exhibition poster",
    byline: "Brutalism Reconstructed", format: "Collage and typography",
    cover: ["genesis-room.jpg", "Genesis 2.0 poster framed on a concrete wall", 1097, 1434],
    text: [
      "I designed Genesis 2.0 for the IEK DELTA poster festival at the MOMus café, on the grounds of the Thessaloniki International Fair.",
      "“AI is not a god” was my starting point. I reworked Michelangelo’s The Creation of Adam, replacing God’s hand with a mechanical claw just out of Adam’s reach."
    ],
    groups: [
      { title: "Human made", layout: "posters",
        body: "I first set “Human Made” around a concrete building. When I switched to collage, I kept the grid and compressed the phrase into one block. Both words share the red MA. Read across for HUMAN and down for MADE.",
        images: [["building.png", "Architectural study of a concrete building", 701, 990], ["type.png", "Early poster with type wrapped around the building", 701, 990], ["lettering.png", "Human Made lettering study", 701, 990]] },
      { title: "Human command", layout: "duo genesis",
        body: "I set “HUMAN COMMAND” in a red strip below the title, like a line of code.",
        images: [["genesis.jpg", "Final Genesis 2.0 poster with the human hand and mechanical claw", 1327, 1770], ["genesis-type.jpg", "Close detail of the printed collage and typography", 1448, 1086]] }
    ]
  },
  {
    slug: "liebe", name: "Liebe", field: "Hospitality identity",
    byline: "Boutique hotel and spa", format: "Wordmark, signage and textiles",
    cover: ["liebe.jpg", "Circular red Liebe sign hanging beside a brick archway", 1206, 1810],
    text: [
      "I built the wordmark around the two lowercase e’s. Their angled crossbars repeat on either side of the tall b.",
      "I paired STIXGeneral with Clother, a rounded sans serif. I set the hotel description to the width of the name so the two lines would sit neatly inside a circular street sign."
    ],
    groups: [
      { title: "Reversing the colours", layout: "linen",
        body: "I tried cream lettering on a red street sign, then reversed the colours for a second mockup. On white cotton, the name appears in red alone.",
        images: [["towel.jpg", "Red wordmark stitched on a white towel", 872, 1550], ["sign.jpg", "Red Liebe lettering on a cream sign", 788, 980], ["robes.jpg", "White hotel robes with the red wordmark", 646, 970], ["construction.png", "Baseline and proportion study of the Liebe wordmark", 1710, 1710]] }
    ]
  },
  {
    slug: "bun-and-bean", name: "Bun & Bean", field: "Menu design",
    byline: "All-day café menu", format: "Two-sided roll fold",
    cover: ["bun-bean.jpg", "Folded green and orange menu with an illustrated burger", 1800, 1890],
    text: [
      "I divided a double-sided A4 sheet into six panels. The burger on the cover gives way to the daily combos at the first fold.",
      "Inside, I gave coffee, burgers and lighter dishes a panel each. I lined up prices on the right so readers can compare items without scanning the descriptions."
    ],
    groups: [
      { title: "The first fold", layout: "duo menus",
        body: "The three panels measure 97, 100 and 100 mm. I made the orange flap 3 mm narrower so it folds neatly inside. The same orange picks out the burger section when the menu lies open.",
        images: [["outside.png", "The outside with daily combos, contact details and the cover", 3600, 2546], ["inside.png", "The inside with three columns for coffee, burgers and lighter dishes", 3600, 2546]] }
    ]
  },
  {
    slug: "eight-leaders", name: "Eight Leaders", field: "Book jacket",
    byline: "Michael Mandelbaum", format: "Cover, spine and flaps",
    cover: ["eight-leaders.jpg", "Greek edition of Eight Leaders with a tilted red 8 on a blue cover", 1980, 1486],
    text: [
      "For this Greek book jacket, I gave the 8 a small base so it would resemble a chess pawn. I tilted it slightly and made it the only red element on the cover.",
      "I repeated the red 8 on the spine so a reader can still spot it when the book sits on a shelf."
    ],
    groups: [
      { title: "Cover to cover", layout: "wide flat",
        body: "I reserved the lighter blue flaps for reviews and the author biography. The darker field runs across the two covers and the 25 mm spine. Unfolded, the jacket measures 485 × 200 mm.",
        images: [["jacket.png", "The complete jacket with biography, back cover, spine, front cover and review flap", 3050, 1258]] }
    ]
  },
  {
    slug: "soul-beer", name: "Soul Beer", field: "Label design",
    byline: "Urban Spirit", format: "Lager can, 500 ml",
    cover: ["soul-beer.jpg", "A can of Soul Beer with a glass of lager on a stone ledge", 2000, 1125],
    text: [
      "I imagined a lager brewed in Psyrri and wanted the label to evoke Athens at a glance. I reduced the skyline to a strip of ochre and black and set the name above the Parthenon.",
      "I tilted the pale yellow lettering upwards and tucked the handwritten “Urban Spirit” into the space beneath it."
    ],
    groups: [
      { title: "Around the can", layout: "wide flat wrap",
        body: "I extended the skyline beyond the Parthenon so the view changes as you turn the can. I placed the barcode and nutrition panel at opposite ends of the artwork so they meet at the back.",
        images: [["label.png", "Wraparound artwork with the Athens skyline, barcode and nutrition information", 2700, 1518]] }
    ]
  }
];
