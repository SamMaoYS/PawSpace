const chapters = ["User research","Competing tools","Room capture","3D reconstruction","CAD replica","Three cases"];
const products = [
  {
    "name": "IKEA Kreativ",
    "img": "assets/products/ikea.jpg",
    "label": "Preview IKEA furniture in your own room",
    "price": "Free",
    "url": "https://www.ikea.com/us/en/customer-service/knowledge/articles/43460e1e-dd01-4fe8-86ac-74efecd7743f.html",
    "credit": "https://www.ikea.com/us/en/newsroom/corporate-news/ikea-launches-new-ai-powered-digital-experience-empowering-customers-to-create-lifelike-room-designs-pub58c94890/"
  },
  {
    "name": "Planner 5D",
    "img": "assets/products/planner.jpg",
    "label": "Scan a floor plan and try furniture layouts",
    "price": "Free tier · Premium $59.99 billed annually",
    "url": "https://planner5d.com/pricing",
    "credit": "https://planner5d.com/ai-list/scan-your-room-and-turn-it-into-3d"
  },
  {
    "name": "magicplan",
    "img": "assets/products/magicplan.png",
    "label": "Measure a property and share floor plans and field reports",
    "price": "First two projects free · paid plans priced per project",
    "url": "https://magicplan.app/pricing",
    "credit": "https://help.magicplan.app/create-and-view-3d-models-in-the-cloud"
  }
];
const stops = [
  {
    "id": "research",
    "chapter": 0,
    "time": "00:00–01:30",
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
    "time": "01:30–02:45",
    "kicker": "One purchase, three tools",
    "title": "What can I learn before I buy a cat bed?",
    "body": "IKEA shows how a product looks at home. Planner 5D lets me try furniture layouts. magicplan gives me a measured plan of the room.",
    "frames": [],
    "talk": "On the left, IKEA Kreativ lets me see catalogue furniture in my space. I would use it if I wanted to know how an IKEA piece looked next to the bed. In the middle is the starting screen for a Planner 5D project. I can build a layout, and the Premium plan includes item resizing and AI design tools. On the right, magicplan turns site measurements into a floor plan I can share. The prices use different units, so read each price beside the job it buys. Now imagine my partner looking over my shoulder and asking a very practical question. Tomorrow morning, will both of us still be able to use our desks?",
    "action": "Point to each official product image and describe what a resident takes away.",
    "bridge": "Here is how that question plays out in PawSpace.",
    "kind": "market"
  },
  {
    "id": "market-answer",
    "chapter": 1,
    "time": "02:45–04:00",
    "kicker": "PawSpace in use",
    "title": "“We both need desk space. What size cat bed should we try?”",
    "body": "A resident describes a routine they want to keep. PawSpace uses the room layout to suggest a placement and the outside dimensions to shop for.",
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
    "talk": "The resident has already told us what matters: two people need to get up from their desks, and the cat bed can move. Look at the green rectangle. It is the same size in both plans, but the nearest chair is much farther away on the right. That gives the resident a product size to look for, a place to try it and a reason for the choice. They can ask in everyday language without drawing a floor plan or learning CAD. We prepared this example exchange from the case measurements. Later we will return to this bedroom and see what happens if keeping the path past the bed matters more.",
    "action": "Point to the green footprint, then to the nearest chair in both views.",
    "bridge": "First we need to know where the furniture is and how much floor it occupies.",
    "question": "Both spots look empty. Which one should we try first?",
    "reply": "Try a 60 × 40 cm footprint at the foot of the bed. That leaves about 72 cm more space to the nearest chair. Pull both chairs back as you normally would."
  },
  {
    "id": "capture",
    "chapter": 2,
    "time": "04:00–05:20",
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
    "time": "05:20–06:35",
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
    "time": "06:35–08:00",
    "kicker": "CAD · preparing the alternatives",
    "title": "Keep the room. Try a different arrangement.",
    "body": "The textured scan is on the left and the scale replica is on the right. Our team can move furniture and draw a product footprint while the resident describes how they use the room.",
    "frames": [
      {
        "src": "assets/overview.jpg",
        "label": "Textured scan · doorway, sofa and peninsula",
        "alt": "Textured scan · doorway, sofa and peninsula"
      },
      {
        "src": "assets/design-views/overview.jpg",
        "label": "CAD replica · the same three landmarks",
        "alt": "CAD replica · the same three landmarks"
      }
    ],
    "talk": "Find the doorway, the sofa and the kitchen peninsula in the scan. Now find the same three landmarks in the replica. Their positions match, which lets us change a single object and measure the result from the same viewpoint. We do the modelling and prepare the layouts. The household gets to answer a more familiar question: which activities should this room still support? We captured the first living room ourselves. For the other two cases we built replicas from existing scans. These are three separate homes, each with its own priorities. For each one, we will finish with a decision the household can try on site.",
    "action": "Identify the same sofa, doorway and peninsula in both views.",
    "bridge": "Our first household is preparing for a cat and needs places for four items."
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
    "kicker": "Case 2 · Living room with cats",
    "title": "Where can someone crouch to scoop the litter?",
    "body": "A storage box borders one side of the tray. An armchair limits the other. The household also needs to reach the water bowls and lift out the bedding near the sofa and TV.",
    "frames": [
      {
        "src": "assets/final/83-scan.webp",
        "label": "Living room · existing furniture and pet supplies",
        "alt": "Living room · existing furniture and pet supplies"
      },
      {
        "src": "assets/final/zone-2.webp",
        "label": "Close-up · litter tray beside the storage box",
        "alt": "Close-up · litter tray beside the storage box"
      }
    ],
    "talk": "Look first at the whole room. The cats already have two familiar beds, bowls by the window and a litter tray. Now look at the close-up. The storage box sits right beside the tray. A person needs space to crouch, turn and lift a bag. Moving the tray would change the cats’ routine. The household wants to see whether rearranging the seating can solve the problem.",
    "action": "Point to the armchair in the overview and the storage box in the close-up.",
    "bridge": "If the tray stays, what can move?"
  },
  {
    "id": "pet-room",
    "chapter": 5,
    "time": "12:05–12:30",
    "kicker": "Case 2 · What stays in place",
    "title": "Keep the cats’ familiar spots.",
    "body": "Leave the beds by the TV and sofa and the bowls by the window. Try moving the armchair where the scooping area meets the space people use to get up from the sofa.",
    "frames": [
      {
        "src": "assets/final/83-model.webp",
        "label": "Room replica · the armchair and surrounding furniture",
        "alt": "Room replica · the armchair and surrounding furniture",
        "model": "assets/scene_00083_00-replica.glb"
      }
    ],
    "talk": "Watch the armchair in the middle as the model turns. We are keeping the tray, beds and bowls where the cats know them. That leaves one decision for the household: how much of the shared floor should go to scooping and how much to moving around the sofa?",
    "action": "Identify the armchair and sofa as the replica rotates.",
    "bridge": "Freeze the view and measure the original arrangement."
  },
  {
    "id": "chair-test",
    "chapter": 5,
    "time": "12:30–13:45",
    "kicker": "Case 2 · Original layout",
    "title": "The original layout leaves more room by the sofa.",
    "body": "The armchair sits about 88 cm from the litter tray and 112 cm from the sofa. This arrangement is worth keeping if people often pass in front of the sofa.",
    "frames": [
      {
        "src": "assets/final/83-A.webp",
        "label": "Original · 88 cm to the tray, 112 cm to the sofa",
        "alt": "Original · 88 cm to the tray, 112 cm to the sofa",
        "marks": [
          [
            72.3,
            48.1,
            "88 cm",
            "green"
          ],
          [
            53.7,
            64.4,
            "112 cm",
            "rust"
          ]
        ]
      }
    ],
    "talk": "The green line runs from the armchair to the litter tray. The orange one runs from the same armchair to the sofa. Both show the shortest distance between the outside edges in the model. The original layout gives the sofa side more room. Imagine one person standing up while another walks past with a cup. Keeping that extra width could matter to them. Now change the household priority. Suppose the task they struggle with every day is scooping the litter. Keep your eye on the orange line as we move the chair and give the person at the tray more room.",
    "action": "Trace the green and orange lines and name the objects at each end.",
    "bridge": "How much does each side gain or lose?",
    "question": "Can I make more room for scooping and leave the pet supplies where they are?",
    "reply": "Try moving the armchair. Compare the space to crouch by the tray with the space to stand up from the sofa."
  },
  {
    "id": "chair-choice",
    "chapter": 5,
    "time": "13:45–15:30",
    "kicker": "Case 2 · Choosing a layout",
    "title": "Gain 65 cm by the tray. Give up 26 cm by the sofa.",
    "body": "Move the chair if scooping comes first. Keep its original position if the sofa route is busier. If both sides need space, try relocating the storage box and measure again.",
    "frames": [
      {
        "src": "assets/final/83-A.webp",
        "label": "Original · 88 cm to the tray, 112 cm to the sofa",
        "alt": "Original · 88 cm to the tray, 112 cm to the sofa",
        "marks": [
          [
            72.3,
            48.1,
            "88 cm",
            "green"
          ],
          [
            53.7,
            64.4,
            "112 cm",
            "rust"
          ]
        ]
      },
      {
        "src": "assets/final/83-B.webp",
        "label": "Chair moved · 153 cm to the tray, 86 cm to the sofa",
        "alt": "Chair moved · 153 cm to the tray, 86 cm to the sofa",
        "marks": [
          [
            66.6,
            48.5,
            "153 cm",
            "green"
          ],
          [
            45,
            66.7,
            "86 cm",
            "rust"
          ]
        ]
      }
    ],
    "talk": "The two plans have the same orientation. The tray, bowls, beds and sofa stay put. On the right, the armchair has moved sixty-five centimetres left and twenty-five down on the plan. Look at the green line first. The gap by the tray increases from eighty-eight to one hundred and fifty-three centimetres. The orange gap at the sofa drops from one hundred and twelve to eighty-six. A household can act on this trade-off. Ask one person to scoop while the other gets up and walks past the sofa. If they both have room to move comfortably, keep the new layout. If both sides are busy, another option is to leave the chair in its original place and move the storage box instead. That option needs a new measurement and a check that the box still leaves a clear route to the water bowls.",
    "action": "Let the audience compare the plans for two seconds before reading the changes.",
    "bridge": "The last household shares a bedroom and workspace. They want an answer before they buy.",
    "facts": [
      [
        "Chair to tray",
        "88 → 153 cm"
      ],
      [
        "Chair to sofa",
        "112 → 86 cm"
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
        "src": "assets/final/83-B.webp",
        "label": "Familiar pet supplies · shift the chair to make room for scooping",
        "alt": "Familiar pet supplies · shift the chair to make room for scooping"
      },
      {
        "src": "assets/final/73-B.webp",
        "label": "Shared workspace · try 60 × 40 cm at the foot of the bed",
        "alt": "Shared workspace · try 60 × 40 cm at the foot of the bed"
      }
    ],
    "talk": "The first household leaves with four candidate sizes and places to try them. The second can keep the cats’ familiar spots and see exactly what moving a chair costs at the sofa. The third knows which spot to test before buying a bed. In each case, a resident can start with an ordinary question about life at home and see how a recommendation affects everyone who uses the room. Thank you.",
    "action": "Give each household one sentence, then leave the three views up for questions.",
    "bridge": ""
  }
];
