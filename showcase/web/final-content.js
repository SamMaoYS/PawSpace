const chapters = ["User research","Competing tools","Room capture","3D reconstruction","CAD replica","Three cases"];
const products = [
  {
    "name": "IKEA Kreativ",
    "tag": "Retail AR preview",
    "img": "assets/products/ikea.jpg",
    "label": "Preview IKEA furniture in your own room",
    "price": "$0 Free (IKEA Family login; human design from $149/room)",
    "pricing": ["$0 Free", " (IKEA Family login to save). Optional human design from $149/room."],
    "scanning": ["iOS LiDAR Full Room Scan", " & photo eraser. Auto-clears existing furniture; cloud-processed."],
    "editing": ["IKEA 3D catalog only.", " Erase old pieces and preview IKEA items; cannot import owned non-IKEA gear."],
    "petStatus": "no",
    "petBadge": "✕ Not supported",
    "petCheck": "Few IKEA pet SKUs only; no door-swing or daily care-route checks.",
    "url": "https://www.ikea.com/us/en/home-design/",
    "urlLabel": "Official page",
    "credit": "https://www.ikea.com/us/en/newsroom/corporate-news/ikea-launches-new-ai-powered-digital-experience-empowering-customers-to-create-lifelike-room-designs-pub58c94890/",
    "creditLabel": "Newsroom & image"
  },
  {
    "name": "Planner 5D",
    "tag": "Consumer 2D/3D DIY",
    "img": "assets/products/planner.jpg",
    "label": "Scan a floor plan and try furniture layouts",
    "price": "Free · Premium $19.99/mo ($59.99/yr) · Pro $49.99/mo ($399.99/yr)",
    "pricing": ["Free tier (~50% catalog).", " Premium $19.99/mo or $59.99/yr; Pro $49.99/mo ($399.99/yr). Scan Room costs AI credits (350 / 1,050)."],
    "scanning": ["iOS LiDAR (RoomPlan)", " & select Android. Parametric plan + catalog stand-ins; cloud simplifies clutter."],
    "editing": ["Full 2D/3D editor (10k+ items).", " Custom 3D upload needs Pro ($49.99/mo); manual aligning is tedious."],
    "petStatus": "no",
    "petBadge": "✕ Not supported",
    "petCheck": "Lacks real pet-gear rims/drawers; no door-swing or chair-pull alerts.",
    "url": "https://planner5d.com/pricing",
    "urlLabel": "Pricing",
    "credit": "https://planner5d.com/ai-list/scan-your-room-and-turn-it-into-3d",
    "creditLabel": "Scan guide & image"
  },
  {
    "name": "magicplan",
    "tag": "Pro field surveying",
    "img": "assets/products/magicplan.png",
    "label": "Measure a property and share floor plans and field reports",
    "price": "Starter $0 (2 projects) · Team PRO $250–$400/mo · Solo IAP $12.99+/mo",
    "pricing": ["Starter $0 (2 projects).", " Team PRO $250–$400/mo (≥10 proj/mo). Solo US App Store: Sketch $12.99/mo, Report $39.99, Estimate $89.99."],
    "scanning": ["iOS LiDAR Auto-Scan", " (multi-room) & laser meter. Accurate walls/doors in cloud; no lived-in textures."],
    "editing": ["Field markups & estimates.", " Built for contractors & insurance reports, not everyday home layouts."],
    "petStatus": "no",
    "petBadge": "✕ Not supported",
    "petCheck": "Static wall/door numbers only; cannot test crouching or stroller pass.",
    "url": "https://www.magicplan.app/pricing",
    "urlLabel": "Pricing",
    "credit": "https://help.magicplan.app/create-and-view-3d-models-in-the-cloud",
    "creditLabel": "3D docs & image"
  },
  {
    "name": "PawSpace (Ours)",
    "tag": "Pet-home space planner",
    "isOurs": true,
    "img": "paw.png",
    "label": "Local LiDAR room planning for real pet homes",
    "price": "$0 free prototype · Local-first",
    "pricing": ["$0 free open-source prototype.", " No subscription or credit wall; runs locally on user's LiDAR iPhone/iPad Pro."],
    "scanning": ["Local RGB + metric Float32 LiDAR", " + ARKit poses. 2 cm TSDF keeps real furniture & home privacy."],
    "editing": ["Textured scan ↔ CAD replica", " in synced views. Size from real floor gaps + planned plain-language prompts.*"],
    "petStatus": "yes",
    "petBadge": "✓ Core entry point",
    "petCheck": "4 pet zones (bed, tray, bowls, bin) sized by outer rims + door-swing & walking route checks (60 cm path, chair pull).*",
    "url": "https://github.com/SamMaoYS/PawSpace",
    "urlLabel": "GitHub repo",
    "credit": "index.html#compare",
    "creditLabel": "Interactive demo"
  }
];
const stops = [
  {
    "id": "research",
    "chapter": 0,
    "time": "00:00–01:00",
    "kicker": "Designing for life with a pet",
    "title": "Bringing home a cat. Where do four new things go?",
    "body": "People take off shoes at the door, carry food past the kitchen peninsula, and get up from the sofa. A cat bed, litter tray, bowl mat and food bin all need a share of that same floor.",
    "frames": [
      {
        "src": "assets/showcase/pet-zones-render.jpg",
        "label": "Open-plan room · one route links the entrance, kitchen peninsula and sofa",
        "alt": "Open-plan room · one route links the entrance, kitchen peninsula and sofa"
      }
    ],
    "talk": "Imagine coming home tonight with your first cat. You have bought a bed, a litter tray, bowls and a food bin. Each fits the spot you measured. Now picture someone taking off their shoes while you crouch to scoop the tray. You both need the same patch of floor. That is why our questionnaire starts with a recent purchase. Where did the item first go? Did you move it? What was someone trying to do at the time? The 13 household scenarios on our site illustrate that research method. Today we will use three rooms to test what these questions reveal. Watch for three everyday actions: opening a door, scooping litter and pulling out a chair.",
    "action": "Follow the route from the entrance past the kitchen peninsula to the sofa.",
    "bridge": "What help can a household already get before buying?",
    "note": "Survey design · 13 illustrative household scenarios"
  },
  {
    "id": "market",
    "chapter": 1,
    "time": "01:00–02:00",
    "kicker": "Part 2 · Competing tools & positioning",
    "title": "Three room tools, one gap for pet homes.",
    "body": "Existing tools focus on catalog swaps, generic DIY remodeling, or B2B floor plans. PawSpace fills the gap: keep your real furniture in true meters, pick sizes from real gaps, and check doors and daily routes.",
    "facts": [
      [
        "PawSpace entry point",
        "Owned gear + routes"
      ],
      [
        "Cost & privacy",
        "$0 · Local LiDAR"
      ]
    ],
    "frames": [],
    "talk": "Before building PawSpace, we compared three popular room tools. All prices here are US prices in US dollars, checked on November 29, 2026. First is IKEA Kreativ. It is free and scans with LiDAR, but it clears your room to sell IKEA furniture. You cannot test your own litter tray or food bin. Second is Planner 5D. It is great for general 2D and 3D room design, but it uses subscriptions and AI credits—Premium is 19.99 a month or 59.99 a year, scanning costs credits, and custom 3D uploads need the 49.99 Pro plan. Third is magicplan. It gives accurate measurements, but after two free projects it targets B2B teams at 250 to 400 dollars a month, or 12.99 a month solo. More importantly, look at the bottom row: none of these tools checks pet supplies, door swings, or daily walking paths. That is PawSpace’s entry point. We keep your real furniture in true meters, run locally for privacy, and focus directly on pet sizes and walking routes.",
    "action": "Sweep across IKEA Kreativ, Planner 5D and magicplan, pause on the 'Not supported' row, then point to the green PawSpace column.",
    "bridge": "Let’s see how PawSpace answers a real pet question.",
    "kind": "market"
  },
  {
    "id": "market-answer",
    "chapter": 1,
    "time": "02:00–03:00",
    "kicker": "PawSpace in use · Positioning example",
    "title": "“We both need desk space. What size cat bed should we try?”",
    "body": "Instead of drawing a floor plan or guessing sizes, residents state the routine they want to keep. PawSpace compares real clearances and gives an outer size to shop for.",
    "facts": [
      [
        "Outer size to shop",
        "60 × 40 cm"
      ],
      [
        "Extra chair space",
        "+72 cm at foot"
      ]
    ],
    "frames": [
      {
        "src": "assets/final/73-A.webp",
        "label": "Beside the bed · 29 cm to the nearest chair",
        "alt": "Beside the bed · 29 cm to the nearest chair",
        "marks": [
          [
            55.3,
            39.5,
            "29 cm",
            "green"
          ]
        ]
      },
      {
        "src": "assets/final/73-B.webp",
        "label": "At the foot · 101 cm to the nearest chair",
        "alt": "At the foot · 101 cm to the nearest chair",
        "marks": [
          [
            40,
            58.5,
            "101 cm",
            "green"
          ]
        ]
      }
    ],
    "talk": "Here is a quick example of PawSpace in action. Two people share this bedroom with two desks, and they want to add a cat bed. Look at the green rectangle—it is the same 60 by 40 centimetre bed in both views. On the left, beside the bed, the nearest desk chair is only 29 centimetres away. When someone stands up, the chair hits the bed. On the right, at the foot of the bed, the nearest chair is 101 centimetres away—that is 72 centimetres more room. So before buying anything, the user gets three clear answers: what size to buy, where to put it, and what to check at home—without learning CAD. Next, my teammate will show how we capture the real room.",
    "action": "Point to the 29 cm gap on the left, then the 101 cm gap on the right.",
    "bridge": "First we need to capture the real furniture and floor space.",
    "question": "Both spots look empty. Which one should we try first?",
    "reply": "Try a 60 × 40 cm footprint at the foot of the bed. That leaves about 72 cm more space to the nearest chair. Pull both chairs back as you normally would.",
    "pillars": [
      ["01 · Size from real gaps", "Keep real furniture in true meters and set outer sizes before buying."],
      ["02 · Local & low-friction", "Keep scans on-device; paired scan + CAD views remove CAD guesswork."],
      ["03 · Dynamic route checks", "Verify door swings, chair pull-back, and everyday pet-care walkways."]
    ]
  },
  {
    "id": "capture",
    "chapter": 2,
    "time": "03:00–04:00",
    "kicker": "Capture · the resident’s part",
    "title": "Walk around the room with an iPad.",
    "body": "The app records colour images, LiDAR depth and camera pose together as the resident moves past the doorway, sofa and kitchen peninsula.",
    "frames": [],
    "talk": "This is our own recording of the open-plan living room. Watch what enters the frame as the camera passes the arm of the sofa. We see the arm and the strip of floor next to it. Later that is exactly where we will try a cat bed. Colour helps us recognise the furniture, depth gives us distance, and camera pose tells us where the device was looking when it captured each frame. Moving around the furniture gives us a second view of edges we might have missed the first time. The resident’s part is a walk around a familiar room.",
    "action": "The video plays on entry. Point out the doorway and the floor beside the sofa.",
    "bridge": "Now we can bring those separate observations into one measured space.",
    "video": [
      "assets/showcase/app.mp4",
      "assets/showcase/app-cover.png"
    ]
  },
  {
    "id": "reconstruction",
    "chapter": 3,
    "time": "04:00–05:00",
    "kicker": "Reconstruction · recovering scale",
    "title": "Turn many views into one measured room.",
    "body": "We align the depth frames using camera pose and fuse them into a mesh at real-world scale. The door frame and furniture edges share the same coordinates.",
    "frames": [],
    "talk": "As the camera moves, the same sofa arm appears again and again. Each observation has a depth and a camera position. Aligning them puts all those views of the arm in one place. The doorway ends up in the same coordinate system, so we can ask how far the sofa is from that doorway. Look for a place near a wall where furniture hides the floor. The scan only records the surfaces it can see. We use identifiable edges for our measurements, and we keep a physical check for anything that has to move, such as a swinging door.",
    "action": "Trace the camera path on screen and point out the outline of the room.",
    "bridge": "To try a different layout, we also need to move furniture independently.",
    "video": [
      "assets/showcase/camera-path.mp4",
      "assets/showcase/camera-path.jpg"
    ]
  },
  {
    "id": "replica",
    "chapter": 4,
    "time": "05:00–05:32",
    "tab": "Scan + CAD",
    "kicker": "CAD replica · Scan + CAD",
    "title": "What can we change after a scan?",
    "body": "LiDAR gives us the room geometry at real scale. For each item, a labelled 3D box records its category, dimensions, centre and rotation.",
    "frames": [
      {
        "src": "assets/overview.jpg",
        "label": "LiDAR scan · captured surfaces",
        "alt": "Textured scan with a doorway on the left, a kitchen peninsula in the middle and a sofa on the right."
      },
      {
        "src": "assets/design-views/overview.jpg",
        "label": "Editable replica · same viewpoint",
        "alt": "Matching view of the doorway, kitchen peninsula and sofa as separate modelled objects."
      }
    ],
    "talk": "These views show the same living room. On the left, the LiDAR scan captured the sofa and even the bag on the seat. On the right is a layout we can edit. Our starting point for matching furniture is a labelled box: the label tells us what to look for, and the box tells us how much space it occupies, where it sits and which way it faces.",
    "action": "Hold the two views of the living room. The sofa markers appear as the narration introduces the labelled box.",
    "bridge": ""
  },
  {
    "id": "replica-objects",
    "chapter": 4,
    "time": "05:32–06:12",
    "tab": "CAD retrieval",
    "kicker": "CAD replica · CAD retrieval",
    "title": "Which CAD chair fits this box?",
    "body": "Filter by category, then compare width, depth and height. Fit a copy of the closest chair to the box and align it with the recorded position and rotation.",
    "frames": [
      {
        "src": "assets/final/replica-chair-box.webp",
        "label": "Chair box · 77 × 68 × 98 cm (W × D × H)",
        "alt": "A green wireframe shows the labelled chair box at the desk in the MultiScan bedroom."
      },
      {
        "src": "assets/final/replica-chair-match.webp",
        "label": "Retrieved chair · fitted to the box",
        "alt": "Same view with a copy of the closest CAD chair at the box centre and rotation. The neighbouring chair and desk stay in place."
      }
    ],
    "talk": "Here is a chair box from the MultiScan bedroom. We left the original chair out of the search. The label narrows the library to chairs. Of the two candidates in this demo, we picked the one closest in width, depth and height. On the right, a copy of that asset fits the box and faces the desk at the recorded angle. It stays a separate CAD object: we can resize it, turn it or move it without moving the desk.",
    "action": "Hold the box and the fitted chair in the same view. For Q&A: the two candidates are ranked by their mean absolute relative error in width, depth and height before fitting.",
    "bridge": ""
  },
  {
    "id": "replica-centre",
    "chapter": 4,
    "time": "06:12–06:46",
    "tab": "Layout A",
    "kicker": "CAD replica · Layout A",
    "title": "A cat bed fits in front of the sofa.",
    "body": "Layout A puts the bed in the space between the two seats. That is also where someone puts their feet to stand up.",
    "frames": [
      {
        "src": "assets/final/replica-bed-centre.webp",
        "label": "Layout A · centred between the two cushions",
        "alt": "A green cat bed in front of the centre of the sofa, with a dashed 50 by 40 centimetre footprint."
      }
    ],
    "talk": "Back in our own living room, suppose the household wants a cat bed near the sofa. The green dashed line marks the outside dimensions, fifty by forty centimetres. In layout A, the bed sits directly in front of the gap between the two cushions. There is enough floor for it. Now picture someone leaning forward to stand up. Their feet need some of the same space the bed occupies.",
    "action": "Cut back to the living room. Hold on the green footprint and its size label.",
    "bridge": ""
  },
  {
    "id": "replica-window",
    "chapter": 4,
    "time": "06:46–07:22",
    "tab": "Layout B",
    "kicker": "CAD replica · Layout B",
    "title": "Move the same bed 60 cm.",
    "body": "Layout B shifts the bed towards the window-side arm. The floor in front of the middle seats opens up. The nearest constraint is now the door frame.",
    "frames": [
      {
        "src": "assets/final/replica-bed-window.webp",
        "label": "Layout B · same camera, same bed",
        "alt": "The bed now sits by the window-side sofa arm, with a dimension line to the fixed door frame."
      }
    ],
    "talk": "Now the bed has shifted sixty centimetres towards the window. The sofa, the camera angle and the size of the bed are exactly the same. The open patch in front of the cushions is easy to see because only one thing moved. But follow the dashed outline towards the door. We have gained room for someone to stand up, and brought the bed closer to the doorway. That trade-off is what the two layouts reveal.",
    "action": "Cut directly from A to B so the camera stays fixed as the bed changes position.",
    "bridge": ""
  },
  {
    "id": "replica-check",
    "chapter": 4,
    "time": "07:22–08:00",
    "tab": "Check the door",
    "kicker": "CAD replica · Check the door",
    "title": "What does an 18 cm gap tell us?",
    "body": "The line ends at the fixed door frame. Before buying, mark the footprint with tape, open the door fully and try standing up from the sofa.",
    "frames": [
      {
        "src": "assets/showcase/measure-door.jpg",
        "label": "Model check · footprint corner to fixed door frame",
        "alt": "Top-down detail with a 0.18 metre line between the dashed footprint and the fixed door frame."
      }
    ],
    "talk": "This line runs from the corner of the footprint to the fixed door frame, about eighteen centimetres. The door swings through an arc, so that distance alone cannot tell us whether it clears the bed. At home, the resident can tape the outline on the floor, open the door fully, and stand up from the sofa. One scan has narrowed the decision to a size, a position and a specific check.",
    "action": "Show the endpoints of the measurement. Hold the close-up for the hand-off at 3:00.",
    "bridge": "Next, we use this room to plan for all four pet supplies."
  },
  {
    "id": "first-home",
    "chapter": 5,
    "time": "08:00–09:00",
    "kicker": "Case 1 · Open-plan living room",
    "title": "Where do people already walk?",
    "body": "Trace the route from the entrance to the kitchen and sofa. Putting pet supplies along that route would make scooping litter and carrying bowls compete for space.",
    "frames": [
      {
        "src": "assets/showcase/replica-overview.jpg",
        "label": "Existing layout · open-plan living room",
        "alt": "View from the entrance toward the kitchen peninsula and sofa",
        "model": "assets/design.glb"
      }
    ],
    "talk": "Before adding anything, follow someone coming through the door with shopping. They stop to take off their shoes, walk past the peninsula and head for the sofa. Someone else may already be sitting on the folding stool or carrying a bowl from the sink. Now add a cat that needs somewhere to eat, sleep and use a litter tray. Choosing the nearest empty patch for each item could put several of those routines in the same narrow strip. Our first household wants to buy all four essentials together. Let us give each one a place and then check the route again.",
    "action": "Trace the entrance, kitchen peninsula and sofa as the replica rotates.",
    "bridge": "Start with where each item will actually be used."
  },
  {
    "id": "first-layout",
    "chapter": 5,
    "time": "09:00–10:15",
    "kicker": "Case 1 · Proposed layout",
    "title": "Keep the kitchen route clear.",
    "body": "① Cat bed by the sofa arm. ② Litter tray by the shoe cabinet. ③ Bowls outside the peninsula. ④ Food bin against the wall by the TV unit.",
    "frames": [
      {
        "src": "assets/showcase/pet-zones-render.jpg",
        "label": "Proposed layout · numbers identify the four pet supplies",
        "alt": "Proposed layout · numbers identify the four pet supplies",
        "pins": [
          [
            80.7,
            58.59,
            "1"
          ],
          [
            24.17,
            85.09,
            "2"
          ],
          [
            59.52,
            65.3,
            "3"
          ],
          [
            62.32,
            86.43,
            "4"
          ]
        ]
      }
    ],
    "talk": "Start at number four. Moving the food bin against the wall frees the part of the kitchen where people carry water. At number three, both bowls sit on a mat that lifts out for washing. The cat bed at number one stays in the living area near the sofa. Number two is the most interesting compromise. The shoe cabinet is a convenient place for a litter tray when someone is taking waste outside. It is also where another person stops to change shoes. Try one person crouching at the tray while another comes through the door. If either person has to wait, the tray is the first thing we would reconsider.",
    "action": "Point to the numbered positions in this order: 4, 3, 1, 2.",
    "bridge": "With candidate positions in mind, we can answer the shopping question.",
    "question": "We carry dishes through the kitchen. Where should the food bin and bowls go?",
    "reply": "Try the bin by the TV unit and the bowls outside the peninsula. Pull out the folding stool, then carry a bowl to the sink."
  },
  {
    "id": "first-sizes",
    "chapter": 5,
    "time": "10:15–11:30",
    "kicker": "Case 1 · Shopping decision",
    "title": "Shop by outside dimensions. Test the doorway first.",
    "body": "The proposed cat bed sits about 18 cm from the fixed door frame. Tape out its footprint, open the door fully, then try entering while someone scoops the litter.",
    "frames": [
      {
        "src": "assets/showcase/measure-door.jpg",
        "label": "Cat bed footprint to fixed door frame · about 18 cm in the model",
        "alt": "Cat bed footprint to fixed door frame · about 18 cm in the model"
      }
    ],
    "talk": "Here is what this household takes shopping. The bed footprint is fifty by forty centimetres. For the tray, include the rim. For the bowls, measure the entire mat. For the bin, include anything that extends past the base, such as the lid. Those details matter because retailers may list the sleeping area or bowl diameter instead. Notice where the eighteen-centimetre line ends in the picture. It ends at the fixed door frame. To find out whether the door can swing past the bed, mark the same outline on the floor and open the door fully. If it catches, try a shallower bed and measure again.",
    "action": "Read the four candidate sizes, then point to the fixed door frame.",
    "bridge": "Our second household already has a cat. Here the decision is what to move.",
    "facts": [
      [
        "Cat bed footprint",
        "50 × 40 cm"
      ],
      [
        "Litter tray",
        "48 × 38 cm"
      ],
      [
        "Bowl mat",
        "38 × 23 cm"
      ],
      [
        "Food bin",
        "About 25 × 20 cm"
      ]
    ]
  },
  {
    "id": "pet-zones",
    "chapter": 5,
    "time": "11:30–12:05",
    "kicker": "Case 2 · The living room today",
    "title": "Two cages, one cat carpet. Where are they now?",
    "body": "The mint cage sits left of the TV stand. The white carrier is tucked against the sofa. The light padded cat carpet lies under the TV stand, where the shelf covers much of it.",
    "frames": [
      {
        "src": "assets/final/mint-cage.webp",
        "label": "① Mint cage · left of the TV",
        "alt": "Mint cage with a round entrance and a dark grid mat outside."
      },
      {
        "src": "assets/final/white-cage.webp",
        "label": "② White carrier · sofa end",
        "alt": "White handled carrier on the floor between the sofa and a cardboard box."
      },
      {
        "src": "assets/final/tv-cat-carpet.webp",
        "label": "③ Cat carpet · under the TV",
        "alt": "Light padded cat carpet beneath the TV stand, partly hidden by the shelf."
      }
    ],
    "talk": "Here are the actual objects before we change anything. Look at the round entrance in the mint cage beside the TV. The second cage is the smaller white carrier with a handle, beside the sofa. In the third image, follow the legs of the TV stand down to the floor. That light padded piece is the cat carpet. Someone has to reach under the shelf to lift it out. The dark grid by the mint cage entrance is a separate mat.",
    "action": "Show all three original camera views. Point out the light carpet under the shelf and the separate dark mat outside the mint cage.",
    "bridge": "Let’s locate those three items and the litter tray on one plan."
  },
  {
    "id": "pet-room",
    "chapter": 5,
    "time": "12:05–12:30",
    "kicker": "Case 2 · Read the existing room",
    "title": "The tray and bowls share the window side.",
    "body": "④ The litter tray sits beside the stacked storage boxes. Farther along the window are the bowls. The open middle connects the sofa and the feeding area, so we keep that crossing clear.",
    "frames": [
      {
        "src": "assets/final/pet-layout-existing.webp",
        "label": "Existing · ① Mint cage  ② White carrier  ③ Cat carpet  ④ Litter tray",
        "alt": "Existing model. The mint cage is left of the TV stand, the white carrier is at the sofa end, the carpet is under the TV, and the tray is by the window storage.",
        "pins": [
          [
            46.9,
            30.1,
            "1"
          ],
          [
            41.3,
            80,
            "2"
          ],
          [
            64.6,
            30.3,
            "3"
          ],
          [
            83.9,
            44,
            "4"
          ]
        ]
      },
      {
        "src": "assets/final/zone-2.webp",
        "label": "Window side · original litter tray beside the boxes",
        "alt": "Textured scan close-up of the round litter tray and stacked storage boxes."
      }
    ],
    "talk": "The top-down view matches the camera photos. One and two are the cages, three is the carpet under the TV, and four is the tray. Find the bowls farther down that same window wall. This household wants the carpet where a cat can reach it easily, and enough space to clean the tray while someone walks to the sofa. We can reuse spaces at the edges of the room and leave the middle open.",
    "action": "Trace the route from the left side of the plan to the front of the sofa and the bowls. Then point to the numbered items.",
    "bridge": "Here is the first arrangement we would try."
  },
  {
    "id": "pet-layout",
    "chapter": 5,
    "time": "12:30–13:45",
    "kicker": "Case 2 · A placement for each item",
    "title": "Swap the mint cage and tray. Bring the carpet out.",
    "body": "① Put the mint cage beside the window storage, facing into the room. ② Keep the white carrier at the sofa end. ③ Lay the carpet alongside it, behind the sofa’s front edge. ④ Put the litter tray left of the TV stand.",
    "frames": [
      {
        "src": "assets/final/pet-layout-existing.webp",
        "label": "Existing · ① Mint cage  ② White carrier  ③ Cat carpet  ④ Litter tray",
        "alt": "Existing model. The mint cage is left of the TV stand, the white carrier is at the sofa end, the carpet is under the TV, and the tray is by the window storage.",
        "pins": [
          [
            46.9,
            30.1,
            "1"
          ],
          [
            41.3,
            80,
            "2"
          ],
          [
            64.6,
            30.3,
            "3"
          ],
          [
            83.9,
            44,
            "4"
          ]
        ]
      },
      {
        "src": "assets/final/pet-placement-plan.webp",
        "label": "Proposed · ① Mint cage  ② White carrier  ③ Cat carpet  ④ Litter tray",
        "alt": "Proposed model. The mint cage takes the former tray area, the white carrier stays at the sofa, the carpet moves beside it, and the litter tray takes the mint cage’s old spot.",
        "pins": [
          [
            81.7,
            46.5,
            "1"
          ],
          [
            41.3,
            80,
            "2"
          ],
          [
            32.1,
            84.6,
            "3"
          ],
          [
            46.9,
            31.6,
            "4"
          ]
        ]
      }
    ],
    "talk": "Start with the white carrier, number two. It already fits at the end of the sofa, so it stays. Pull the light carpet out from under the TV stand and lay it flat alongside the carrier. Its long edge stays behind the front of the sofa, out of the route across the room. Now follow number one. The mint cage goes by the window storage, roughly where the tray used to be, with its opening toward the room. Number four, the litter tray, goes on the floor to the left of the TV stand, with the dark grid mat flat in front of it. The cage is a different size from the tray, so we used its own footprint in the replica. The bowls and all the human furniture keep their original positions.",
    "action": "Follow the same four numbers across the plans. Pause on ③ so the audience can see the carpet has left the TV shelf.",
    "bridge": "Do those positions still leave enough room to get around when the chair moves?",
    "question": "Where can both cages and the litter tray go without taking over the walkway?",
    "reply": "Reuse the mint cage’s old spot for the tray. Keep the white carrier by the sofa and bring the carpet out beside it. Leave the centre for walking."
  },
  {
    "id": "pet-routes",
    "chapter": 5,
    "time": "13:45–15:30",
    "kicker": "Case 2 · Check the walking routes",
    "title": "Can someone reach the sofa and bowls with the chair pulled back?",
    "body": "The teal band traces a 60 cm test route across the scanned floor, with branches to each pet area. It stays clear when the chair slides 25 cm toward the sofa. Try the household’s usual chair positions and open both cage doors on site.",
    "frames": [
      {
        "src": "assets/final/pet-walking-routes.webp",
        "label": "Teal · 60 cm walking band     Amber · chair pulled 25 cm toward sofa",
        "alt": "A walking band branches from the visible left approach to standing positions near the sofa, both cages, litter tray and window bowls. The amber area shows the chair movement tested."
      },
      {
        "src": "assets/final/pet-placement-room.webp",
        "label": "Proposed room · both cages, carpet and tray",
        "alt": "Rotating replica of the perimeter layout with both cages, the cat carpet and the litter tray.",
        "model": "assets/final/pet-placement.glb"
      }
    ],
    "talk": "Read the width of the teal band, not just the white centre line. We tested a sixty-centimetre-wide strip on the visible floor, including its turns. It clears the proposed items, and it also clears the amber area swept by the chair as it moves twenty-five centimetres toward the sofa. The strip ends where someone can stand beside an item. To try this at home, put both cage doors fully open, pull the chair to the position people actually use, carry a full water bowl to the window and crouch beside the tray. The model covers the visible part of the route. The approach beyond the scan and larger chair movements still need a walk-through. If a door or someone scooping blocks the route, revise the pet placement before settling on it.",
    "action": "Follow the white line from the left to the sofa and bowls. Trace the short branches to both cages and the tray, then point out the amber chair sweep.",
    "bridge": "The bedroom gives us a different movement to test before buying.",
    "facts": [
      [
        "Test walking width",
        "60 cm"
      ],
      [
        "Chair pull tested",
        "25 cm"
      ]
    ]
  },
  {
    "id": "bedroom",
    "chapter": 5,
    "time": "15:30–16:30",
    "kicker": "Case 3 · Bedroom and shared workspace",
    "title": "Two desk chairs need room to pull back.",
    "body": "A bed, two desks and two chairs already share this room. Adding a cat bed also changes the route from the entrance to the bed.",
    "frames": [
      {
        "src": "assets/final/73-scan.webp",
        "label": "Textured scan · bed and two-chair workspace",
        "alt": "Textured scan · bed and two-chair workspace"
      },
      {
        "src": "assets/final/73-model.webp",
        "label": "Room replica · bed and two-chair workspace",
        "alt": "Two office chairs beside the bed in the room replica",
        "model": "assets/scene_00073_00-replica.glb"
      }
    ],
    "talk": "Start with the bed and the two chairs. Now follow the path someone takes from the entrance to the bed. When nobody is sitting at the desks, the floor beside the bed looks available. During the working day, the chairs roll back into that space. We leave the desks, chairs and bed in place and try the same product footprint in two spots. That way the difference between the plans comes from where the cat bed goes.",
    "action": "Locate both chairs, the bed and the entrance in the scan and replica.",
    "bridge": "First try the obvious spot beside the bed."
  },
  {
    "id": "bedside",
    "chapter": 5,
    "time": "16:30–17:35",
    "kicker": "Case 3 · Option A",
    "title": "Beside the bed, the nearest chair is 29 cm away.",
    "body": "The green rectangle shows a 60 × 40 cm outer footprint. This spot keeps the foot of the bed clear, but a desk chair may need the gap when someone stands up.",
    "frames": [
      {
        "src": "assets/final/73-A.webp",
        "label": "Beside the bed · 29 cm to the nearest chair",
        "alt": "Beside the bed · 29 cm to the nearest chair",
        "marks": [
          [
            55.3,
            39.5,
            "29 cm",
            "green"
          ]
        ]
      }
    ],
    "talk": "Imagine finding a cat bed you like in a shop. Its outside dimensions are sixty by forty centimetres, including the padded sides. The green rectangle is that exact footprint on the floor. Here, beside the bed, the nearest desk chair is about twenty-nine centimetres away in its parked position. There is a good reason to want this spot: the route around the foot of the bed stays open. The question is whether both residents can still stand up from their desks. Tape out the rectangle and pull each chair back the way its user actually does.",
    "action": "Point to the green rectangle and follow the short line to the chair.",
    "bridge": "Keep the product size and try the foot of the bed.",
    "question": "I want to keep the foot of the bed clear. What should I check beside the bed?",
    "reply": "Mark out 60 × 40 cm beside the bed. Pull both chairs back to stand up. If either crosses the outline, try the foot of the bed."
  },
  {
    "id": "bedroom-choice",
    "chapter": 5,
    "time": "17:35–19:15",
    "kicker": "Case 3 · Option B and purchase decision",
    "title": "Try the foot of the bed before ordering.",
    "body": "This spot leaves about 101 cm to the nearest chair, a gain of 72 cm. If the route past the bed matters more, try the side again with the spare chair tucked in. Check it with both desks in use.",
    "frames": [
      {
        "src": "assets/final/73-A.webp",
        "label": "Beside the bed · 29 cm to the nearest chair",
        "alt": "Beside the bed · 29 cm to the nearest chair",
        "marks": [
          [
            55.3,
            39.5,
            "29 cm",
            "green"
          ]
        ]
      },
      {
        "src": "assets/final/73-B.webp",
        "label": "At the foot · 101 cm to the nearest chair",
        "alt": "At the foot · 101 cm to the nearest chair",
        "marks": [
          [
            40,
            58.5,
            "101 cm",
            "green"
          ]
        ]
      }
    ],
    "talk": "The green rectangle is still sixty by forty. At the foot of the bed, the closest chair is now about one hundred and one centimetres away. That gives the work area seventy-two centimetres more clearance. For two people who use both desks every day, this is the spot to try first. Tape out the footprint, pull back both chairs, and walk from the door to the bed as you would at night. If a particular product is larger at the base or has a thick rim, repeat the test with its actual dimensions. The case supports a candidate size and a place to try it. If the household cares most about keeping the foot of the bed clear, it can revisit the other option and tuck a spare chair under its desk. The deciding test is what happens when both desks are occupied.",
    "action": "Compare the two green rectangles, then trace the walk from the door to the bed.",
    "bridge": "Each household now has a decision it can test.",
    "question": "We use both desks every day. What size and position should we try first?",
    "reply": "Try a 60 × 40 cm outer footprint at the foot of the bed. Pull the chairs out and walk to the bedside before placing the order."
  },
  {
    "id": "close",
    "chapter": 5,
    "time": "19:15–20:00",
    "kicker": "Three household decisions",
    "title": "What size? Which spot? What should we try first?",
    "body": "Residents describe the routines they want to keep. PawSpace puts furniture, pet supplies and the space people need to move on the same plan.",
    "frames": [
      {
        "src": "assets/showcase/pet-zones-render.jpg",
        "label": "First cat · size four essentials together",
        "alt": "First cat · size four essentials together"
      },
      {
        "src": "assets/final/pet-placement-plan.webp",
        "label": "Living room · place both cages, carpet and litter tray along the edges",
        "alt": "Proposed model. The mint cage takes the former tray area, the white carrier stays at the sofa, the carpet moves beside it, and the litter tray takes the mint cage’s old spot.",
        "pins": [
          [
            81.7,
            46.5,
            "1"
          ],
          [
            41.3,
            80,
            "2"
          ],
          [
            32.1,
            84.6,
            "3"
          ],
          [
            46.9,
            31.6,
            "4"
          ]
        ]
      },
      {
        "src": "assets/final/73-B.webp",
        "label": "Shared workspace · try 60 × 40 cm at the foot of the bed",
        "alt": "Shared workspace · try 60 × 40 cm at the foot of the bed"
      }
    ],
    "talk": "The first household leaves with four candidate sizes and places to try them. The second has a spot for each cage, a carpet the cats can reach, and a litter tray they can clean while keeping a route to the sofa and bowls. The third knows which spot to test before buying a bed. In each case, a resident can start with an ordinary question about life at home and see how a recommendation affects everyone who uses the room. Thank you.",
    "action": "Give each household one sentence, then leave the three views up for questions.",
    "bridge": ""
  }
];
