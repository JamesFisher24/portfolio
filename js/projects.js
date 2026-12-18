/**
 * Single source of truth for James Fisher's Engineering Portfolio.
 * Verified facts only — zero invented claims, zero public TBD clutter.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "James Fisher",
    degree: "B.S. Mechanical Engineering",
    institution: "Benedictine College, Atchison, KS",
    expectedGraduation: "May 2029",
    gpa: "3.7 / 4.0",
    honors: "Dean's List (All 3 Semesters)",
    email: "james.francis.fisher@gmail.com",
    github: "https://github.com/JamesFisher24",
    githubHandle: "github.com/JamesFisher24",
    linkedin: "https://www.linkedin.com/in/james-fisher-b39922429/",
    domain: "projects.fisherlabs.org",
    location: "Winfield, IL (DuPage County / Western Chicago Suburbs)"
  },

  filterTags: [
    "All",
    "CAD",
    "Robotics",
    "Embedded",
    "Fabrication",
    "Software"
  ],

  experience: [
    {
      id: "wm-international-internship",
      title: "Mechanical Engineering Intern — WM International Engineering",
      subtitle: "Lisle, IL · Defense & Alternative Fuels",
      status: "Industry Internship",
      statusType: "completed",
      date: "Summer 2024",
      coverImage: "assets/images/WMI CAD vs Build.jpg",
      coverFit: "cover",
      coverAlt: "Side-by-side comparison of the CAD assembly and fabricated U.S. Army generator engine test bench at WM International Engineering",
      gallery: [
        {
          src: "assets/images/WMI Engine Test Bench CAD.jpg",
          caption: "CAD assembly of the aluminum-extrusion test bench frame, engine mount, and front control panel"
        },
        {
          src: "assets/images/WMI Engine Test Bench.jpg",
          caption: "Fabricated engine test bench frame, engine mounting, and control panel built for a U.S. Army generator project"
        }
      ],
      summary:
        "Designed and built a mobile aluminum-extrusion engine test bench frame (engine mounting, control panel fabrication/wiring, RPM sensor) for a U.S. Army generator project, and ran MATLAB DME fuel-injector flow simulations.",
      highlightMetric:
        "Delivered the working U.S. Army engine test bench and contributed MATLAB DME injector simulations to a co-authored research paper.",
      tags: ["CAD", "Prototyping", "Simulation", "Fabrication"],
      problem:
        "Design and build a mobile test bench frame and control panel for a U.S. Army engine-generator test setup, and model Dimethyl Ether (DME) fuel injector flow behavior against experimental rig data.",
      whatIBuilt:
        "Designed and fabricated the engine test bench frame (focusing on engine mounting, control panel fabrication and wiring, and the engine RPM sensor), CNC-machined custom aluminum components, and built MATLAB flow-rate simulations of synthetic DME fuel injectors validated against bench test runs.",
      toolsSkills: [
        "Test bench & frame CAD",
        "CNC machining",
        "Control panel wiring & RPM sensor",
        "MATLAB / Simulink",
        "Experimental data correlation"
      ],
      resultMetrics:
        "Delivered the working U.S. Army engine-generator test bench and contributed the MATLAB DME fuel-injector simulations to a co-authored alternative fuels research paper.",
      linksMedia: [
        { label: "CAD & build photos in Details", type: "note" }
      ],
      details: {
        mentorship:
          "Completed during Summer 2024 under Dr. William de Ojeda (PhD in Mechanical Engineering; owner of WM International Engineering).",
        subProjects: [
          {
            name: "U.S. Army Engine-Generator Test Bench",
            points: [
              "Designed and fabricated a mobile aluminum-extrusion test bench frame to mount and test the engine-generator assembly.",
              "Focused on engine mounting, control panel fabrication and electrical wiring, and engine RPM sensor integration.",
              "CNC-machined custom aluminum mounting brackets and hardware for industrial vibration duty."
            ]
          },
          {
            name: "Dimethyl Ether (DME) Alternative Fuel Simulations",
            points: [
              "Built MATLAB dynamic flow-rate simulations modeling internal injector pressures and velocities for synthetic DME fuel.",
              "Correlated simulated pressure profiles against experimental bench test data to validate model accuracy.",
              "Contributed the DME fuel-injector simulation work to a co-authored research paper on alternative fuel delivery."
            ]
          }
        ]
      }
    },
    {
      id: "cleo-communications-internship",
      title: "Software & Cloud Infrastructure Intern — Cleo Communications",
      subtitle: "Remote · Backend & Frontend Diagnostics Tools, Cloud Infrastructure",
      status: "Industry Internship",
      statusType: "completed",
      date: "Summer 2026",
      summary:
        "Built and maintained backend and frontend diagnostics tools for large-scale enterprise infrastructure using Docker, AWS, Infrastructure as Code (IaC), CI/CD pipelines, and AI-assisted engineering workflows.",
      highlightMetric:
        "Summer 2026 (Remote) · Shipped backend & frontend diagnostics tooling across Docker, AWS, IaC, and CI/CD pipelines.",
      tags: ["Software"],
      problem:
        "Build and support internal backend and frontend diagnostics tools and cloud workflows for large-scale enterprise integration infrastructure.",
      whatIBuilt:
        "Developed backend and frontend diagnostics tools while working across Docker, AWS, Infrastructure as Code (IaC), Git, and CI/CD pipelines, applying disciplined AI-assisted coding workflows to verify outcomes.",
      toolsSkills: [
        "Backend & frontend diagnostics",
        "Docker & AWS",
        "Infrastructure as Code (IaC)",
        "CI/CD pipelines & Git",
        "AI-assisted engineering"
      ],
      resultMetrics:
        "Delivered backend and frontend diagnostics tooling in a remote production environment using Docker, AWS, IaC, and automated CI/CD pipelines.",
      linksMedia: [],
      details: {
        designNotes: [
          "Worked remotely during Summer 2026 focused primarily on backend and frontend diagnostics tools supporting large-scale enterprise infrastructure.",
          "Built practical fluency in Docker, AWS, Infrastructure as Code (IaC), Git version control, and CI/CD pipelines.",
          "Used spec-driven AI-assisted development workflows, verifying generated code against automated CI/CD checks and tests."
        ]
      }
    }
  ],

  projects: [
    {
      id: "chess-machine",
      title: "Automatic Chess Machine — 4-Axis Cable-Driven Robot",
      subtitle: "Personal Electro-Mechanical & Custom PCB Build",
      status: "In Progress",
      statusType: "in-progress",
      date: "Ongoing",
      featured: true,
      coverImage: "assets/images/Chess Robot CAD inside.png",
      coverFit: "contain",
      coverAlt: "Internal Onshape CAD of the 4-axis cable-driven chess robot showing corner worm-drive reels, 64-sensor matrix, and central motherboard",
      gallery: [
        {
          src: "assets/images/Chess Machine worm drive.png",
          caption: "Custom 3D-printed pivoting worm-drive string reel: non-backdrivable, pivots around the motor axis to stay aligned, with the spool integrated inside the gear center"
        },
        {
          src: "assets/images/Chess Robot CAD inside.png",
          caption: "Internal Onshape CAD showing all four corner worm-drive reels, 64-square magnetic sensor matrix, and central motherboard"
        },
        {
          src: "assets/images/Custom PCB for chess machine.jpg",
          caption: "Assembled custom motherboard integrating Raspberry Pi Zero 2 W, Raspberry Pi Pico, and 4× L293D motor drivers"
        },
        {
          src: "assets/images/Chess Robot Cad.png",
          caption: "Exterior Onshape CAD assembly designed to look like a traditional wooden chessboard"
        },
        {
          src: "assets/images/In Progress Chess Robot.jpg",
          caption: "Pre-finish board surface: multi-material 3D-printed wood-fiber filament (custom G-code manual filament swaps on a single-extruder printer) framed in solid wood"
        }
      ],
      summary:
        "Self-contained autonomous chessboard disguised as a classic wood board — featuring a custom 3D-printed pivoting worm-drive string reel, home-spun motherboard PCB, 64-sensor magnetic matrix, and hand-written MicroPython IK.",
      highlightMetric:
        "Iterated CoreXY → belt gantry → compact pivoting worm-drive reel with parabolic spool-diameter regression & multi-material wood-filament surface.",
      tags: ["Robotics", "Embedded", "CAD", "Prototyping", "Software"],
      filterCategories: ["Robotics", "Embedded", "CAD", "Prototyping", "Software"],
      problem:
        "Build a fully automatic chessboard that looks like a classic wooden board — hiding all actuation, sensing, and electronics inside a thin enclosure.",
      whatIBuilt:
        "Iterated the movement platform from CoreXY and belt-driven gantries to a compact, 3D-printed pivoting worm-drive string reel (spool integrated inside the gear, non-backdrivable, pivoting around the motor axis). Engineered a custom motherboard (Pi Zero 2 W + Pi Pico + 4× L293D), a 64-sensor magnetic matrix, hand-written MicroPython IK with parabolic spool-diameter regression, and a multi-material wood-filament top surface printed via custom G-code.",
      toolsSkills: [
        "Onshape CAD",
        "Custom worm-drive mechanics",
        "Custom PCB design",
        "Hand-written MicroPython IK",
        "Parabolic regression",
        "Multi-material G-code"
      ],
      resultMetrics:
        "Powered-on custom motherboard verified; hand-written MicroPython IK engine uses parabolic regression for spool diameter compensation, @micropython.native stepping, and bit-packed bytearray playback for jitter-free motion on a Raspberry Pi Pico.",
      linksMedia: [
        {
          label: "GitHub: Chess-Machine",
          url: "https://github.com/JamesFisher24/Chess-Machine",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Movement Platform Evolution: Iterated through CoreXY and belt-driven gantry concepts before inventing a compact 3D-printed worm-drive string reel.",
          "Pivoting Worm-Drive Mechanism: Non-backdrivable worm gear with the spool built directly into the center of the gear for maximum compaction; the entire assembly pivots around the motor axis so the string always feeds straight toward the magnet carriage.",
          "Spool-Diameter Regression: Ran a parabolic regression on the string reel to dynamically compensate for the changing effective spool diameter as string winds and unwinds.",
          "Board Fabrication: Printed the playing surface on a single-material 3D printer using custom G-code and manual filament switches with wood-fiber-infused filament so it can be stained and finished alongside the real wood rim (photo shows pre-finish state).",
          "Electronics & Hand-Written Firmware: Custom motherboard PCB (Raspberry Pi Zero 2 W, Raspberry Pi Pico, 4× L293D drivers) + 64-sensor magnetic matrix with custom multiplexer; hand-written MicroPython IK using @micropython.native, bit-packed bytearrays, and UART ACK."
        ]
      }
    },
    {
      id: "autonomous-delivery-drone",
      title: "Autonomous Delivery Drone (<$500 Discovery Project)",
      subtitle: "Project Lead (with Mark Schroder) · Benedictine College Funded",
      status: "Completed",
      statusType: "highlight",
      date: "2025 – 2026",
      coverImage: "assets/images/Drone.jpeg",
      coverFit: "cover",
      coverAlt: "Custom sub-$500 quadcopter in flight carrying two Red Bull cans with a front-mounted Raspberry Pi Camera",
      gallery: [
        {
          src: "assets/images/Drone.jpeg",
          caption: "Flight test of the custom quadcopter carrying a dual Red Bull can payload with front-mounted Raspberry Pi Camera"
        },
        {
          src: "assets/images/Drone Presentation.jpg",
          caption: "Discovery Day presentation with teammate Mark Schroder (Faculty Advisor: Prof. Tony Bujana), showing the drone, schematic, and thrust-vs-power plot (2.3 kg max carrying capacity)"
        }
      ],
      summary:
        "College-funded autonomous delivery quadcopter pairing a Matek H743-SLIM (ArduPilot) flight controller and ESP32 2.4 GHz Wi-Fi MAVLink telemetry with a Pi Zero 2 W AprilTag vision computer.",
      highlightMetric:
        "$485 total BOM · 2.3 kg max carrying capacity · Flight-tested with dual Red Bull can payload.",
      tags: ["Robotics", "Embedded", "Prototyping", "Software"],
      filterCategories: ["Robotics", "Embedded", "Prototyping", "Software"],
      problem:
        "Demonstrate that a custom autonomous short-range delivery drone built for under $500 can perform GPS waypoint navigation and vision-guided precision delivery — challenging $20,000+ commercial systems.",
      whatIBuilt:
        "Led a 2-person, college-funded Discovery Project ($485 BOM) using a two-tier architecture: a Matek H743-SLIM flight controller running ArduPilot for GPS waypoint flight, stabilization, and FAA Remote ID, paired with a Raspberry Pi Zero 2 W + Pi Camera companion computer for AprilTag detection over MAVLink and an ESP32 2.4 GHz Wi-Fi MAVLink telemetry link.",
      toolsSkills: [
        "ArduPilot & Matek H743-SLIM",
        "Raspberry Pi Zero 2 W",
        "ESP32 Wi-Fi MAVLink",
        "AprilTag vision (Python)",
        "Flight tuning & testing"
      ],
      resultMetrics:
        "Built for $485 total BOM with a measured 2.3 kg max carrying capacity; completed autonomous flight testing and presented at Benedictine College Discovery Day carrying a dual Red Bull can payload.",
      linksMedia: [
        {
          label: "GitHub: drone",
          url: "https://github.com/JamesFisher24/drone",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Funded through Benedictine College's Discovery Project program (James Fisher & Mark Schroder; Faculty Advisor: Professor Tony Bujana) with a $485 total BOM.",
          "Mission-Critical Flight System: Matek H743-SLIM running ArduPilot handles real-time stabilization, GPS waypoint navigation, FAA Remote ID, and ground-station communication over an ESP32 2.4 GHz Wi-Fi MAVLink telemetry link.",
          "Precision Delivery System: Raspberry Pi Zero 2 W processes Pi Camera feeds for AprilTag ground markers and sends precision positioning commands to the flight controller via UART MAVLink.",
          "Measured 2.3 kg max carrying capacity on thrust-vs-power bench tests and flight-tested with a dual Red Bull can payload ('Giving Red Bull Wings')."
        ]
      }
    },
    {
      id: "basswood-warren-truss-bridge",
      title: "ENGR-2300 Statics — Basswood Warren Truss Bridge",
      subtitle: "Team A1: James Fisher, Mark Schroder, Liam Craver",
      status: "1st Place / 19 Teams",
      statusType: "highlight",
      date: "Fall 2026",
      coverImage: "assets/images/Statics Bridge.jpg",
      coverFit: "cover",
      coverAlt: "Completed 28.6 g basswood Warren truss bridge prior to load testing",
      gallery: [
        {
          src: "assets/images/Statics Bridge.jpg",
          caption: "Completed 28.6 g basswood Warren truss bridge built from twenty-two 1/8-inch square sticks over a 1:1 painter's-tape jig"
        },
        {
          src: "assets/images/Statics Bridge Drawing.png",
          caption: "Isometric A4 engineering drawing of the Team A1 Warren truss bridge (drawn by James Fisher)"
        }
      ],
      summary:
        "Ultra-lightweight 28.6 g basswood Warren truss bridge built over a 1:1 technical drawing jig with torsion-braced legs to maximize load-to-mass efficiency.",
      highlightMetric:
        "1st of 19 teams · 1,230.7 load/mass efficiency (2nd place: 717.9) · Held 77.6 lb at 28.6 g.",
      tags: ["CAD", "Prototyping", "Fabrication"],
      filterCategories: ["CAD", "Prototyping", "Fabrication"],
      problem:
        "Design, build, and test the highest-efficiency basswood bridge meeting strict dimensional constraints and a rolling ping-pong ball clearance check.",
      whatIBuilt:
        "Constructed a 28.6 g Warren truss bridge from twenty-two 1/8-inch square basswood sticks using Loctite Super Glue and a 1:1 technical drawing jig (sticky-side-up painter's tape). Added leg cross-members after initial plan review to resist torsional failure modes.",
      toolsSkills: [
        "Statics & truss analysis",
        "Engineering drawings & 1:1 jigs",
        "Precision fabrication",
        "Structural load testing"
      ],
      resultMetrics:
        "1st Place out of 19 teams with a structural efficiency (load/mass) of 1,230.7 (2nd place: 717.9). Held 77.6 lb (35,198.7 g) at 28.6 g bridge mass (2nd lightest overall).",
      linksMedia: [
        {
          label: "Statics Bridge Report (PDF)",
          url: "assets/docs/Statics Bridge Report.pdf",
          type: "link"
        }
      ],
      details: {
        metricsTable: [
          { metric: "Final Ranking", result: "1st Place", context: "Out of 19 student engineering teams" },
          { metric: "Bridge Mass", result: "28.6 g", context: "2nd lightest overall (Lightest: 24.7 g)" },
          { metric: "Max Load Held", result: "77.6 lb (35,198.7 g)", context: "Sustained full structural failure test" },
          { metric: "Structural Efficiency", result: "1,230.7", context: "Load / Mass ratio (2nd place was 717.9)" },
          { metric: "Vertical Reaction Forces", result: "201.8 N / 143.5 N", context: "Resolved statically at support pins" }
        ],
        designNotes: [
          "Warren truss selected for simplicity and strength-to-weight efficiency; added cross-members in bridge legs after initial plan submission to resist torsion.",
          "Constructed from twenty-two 1/8-inch square basswood sticks using Loctite Super Glue and aligned over a 1:1 drawing with sticky-side-up painter's tape.",
          "Post-test inspection showed roadbed bottom cross-members failed at load application while the main truss structure remained intact."
        ]
      }
    },
    {
      id: "competitive-robotics",
      title: "FIRST Robotics — 2 Years FLL & 4 Years FTC (Team 19168)",
      subtitle: "Co-Founder, Team Captain & Lead Designer · Coach: Dr. William de Ojeda",
      status: "98th Percentile Worldwide",
      statusType: "highlight",
      date: "6 Years Total",
      coverImage: "assets/images/FTC 4-Season Showcase.jpg",
      coverFit: "cover",
      coverAlt: "4-season evolution of FTC Team 19168 robots from 2021-22 Freight Frenzy through 2024-25 Into the Deep",
      gallery: [
        {
          src: "assets/images/FTC 2024-25 CAD.png",
          caption: "2024–25 Into the Deep — Onshape CAD assembly (first season after leading the migration from Inventor to Onshape)"
        },
        {
          src: "assets/images/FTC 2024-25 Field.jpg",
          caption: "2024–25 Into the Deep — Competition robot on the field with vertical linear slides and 5-servo multi-axis claw"
        },
        {
          src: "assets/images/FTC 2023-24 CenterStage CAD.jpg",
          caption: "2023–24 CenterStage — Studio Autodesk Inventor CAD render of Team 19168's robot"
        },
        {
          src: "assets/images/FTC 2022-23 PowerPlay.jpg",
          caption: "2022–23 PowerPlay — State-qualifying robot on the field with vertical slide and custom alignment vee/claw"
        },
        {
          src: "assets/images/FTC 2021-22 Freight Frenzy.jpg",
          caption: "2021–22 Freight Frenzy — Rookie Year State-qualifying robot (State Rookie of the Year)"
        },
        {
          src: "assets/images/FTC Team 19168.jpg",
          caption: "FTC Team 19168 ('TOTUS 1 TUUS') with coach Dr. William de Ojeda at competition"
        }
      ],
      summary:
        "Co-founded FTC Team 19168 after 2 years of FLL; led mechanical design (Inventor → Onshape migration), 5-servo multi-axis claw intake, and PID-controlled vertical lift across 4 State-qualifying seasons.",
      highlightMetric:
        "4× State qualifier (incl. Rookie of the Year) · 98th percentile globally · Pickup 10s → 6s · 100% PID lift.",
      tags: ["Robotics", "CAD", "Prototyping"],
      filterCategories: ["Robotics", "CAD", "Prototyping"],
      problem:
        "Co-found and lead a competitive FIRST Tech Challenge robotics team through four high-school seasons, designing reliable, high-scoring electro-mechanical robots under strict size and match constraints.",
      whatIBuilt:
        "Started with 2 years of FLL (beginning with City Shaper), then co-founded FTC Team 19168 with two friends and the same coach. Directed mechanical design using Autodesk Inventor (first 3 seasons) before leading the team's migration to Onshape in the final season; engineered a 5-servo multi-axis claw intake and a PID-controlled linear-slide lift.",
      toolsSkills: [
        "Onshape & Inventor CAD",
        "FEA & force-moment analysis",
        "PID feedback control",
        "3D printing & CNC",
        "Team leadership"
      ],
      resultMetrics:
        "Qualified for the Illinois State Championship all 4 FTC seasons (including Rookie Year), won State Rookie of the Year, and scored in the 98th percentile worldwide. Claw redesign cut pickup time from 10s to 6s (+30 est. pts/match); PID lift achieved 100% success rate.",
      linksMedia: [
        {
          label: "2025 FTC Portfolio (PDF)",
          url: "assets/docs/Portfolio 2025.pptx.pdf",
          type: "link"
        },
        {
          label: "2024 FTC Portfolio (PDF)",
          url: "assets/docs/Portfolio 2024 FINAL.pdf",
          type: "link"
        }
      ],
      details: {
        mentorship:
          "2 years of FIRST LEGO League (starting with City Shaper) followed by 4 years as co-founder, Team Captain, and Lead Designer of FTC Team 19168 ('TOTUS 1 TUUS') under coach Dr. William de Ojeda.",
        designNotes: [
          "Qualified for the State Championship every single season of FTC, including Rookie Year (winning State-level Rookie of the Year) and ranking in the 98th percentile worldwide.",
          "Used Autodesk Inventor for the first three FTC seasons, then spearheaded the migration to Onshape in 2024–25 and trained the team — significantly improving collaboration and iteration speed.",
          "Redesigned the 2024–25 floor intake from a rubber wheel to a 5-servo multi-axis claw, reducing average pickup time from 10 seconds to 6 seconds (+30 estimated points/match).",
          "Optimized a PID-controlled vertical linear-slide lift using force-moment and cost-benefit analysis, achieving a 100% success rate in the final season."
        ]
      }
    },
    {
      id: "fsae-chassis",
      title: "Benedictine College FSAE — Chassis Team (2025–26)",
      subtitle: "Car #108 · 4140 Chromoly Steel Spaceframe",
      status: "Competed (2025–26)",
      statusType: "completed",
      date: "2025 – 2026",
      coverImage: "assets/images/FSAE Team.webp",
      coverFit: "cover",
      coverAlt: "Benedictine College Motorsports FSAE team #108 with the completed race car at competition",
      gallery: [
        {
          src: "assets/images/FSAE Team.webp",
          caption: "Benedictine College Motorsports (#108) with the completed 2025–26 Formula SAE race car at competition"
        },
        {
          src: "assets/images/FSAE Chassis.jpg",
          caption: "Welded 4140 chromoly steel tubular spaceframe chassis hanging in the paint booth"
        }
      ],
      summary:
        "Contributed to rules-compliant chassis design and hands-on 4140 chromoly steel fabrication (tube notching, jigging, and welding) for Benedictine College Motorsports Car #108.",
      highlightMetric:
        "Fabricated 4140 chromoly spaceframe and competed with Car #108 at 2025–26 Formula SAE.",
      tags: ["CAD", "Fabrication", "Prototyping"],
      filterCategories: ["CAD", "Fabrication", "Prototyping"],
      problem:
        "Design and fabricate a rules-compliant 4140 chromoly steel tubular spaceframe chassis for Benedictine College's 2025–26 Formula SAE race car.",
      whatIBuilt:
        "Contributed to chassis design to ensure compliance with FSAE structural and safety rules, and performed hands-on tube notching, fixture jigging, and welding fabrication on the 4140 chromoly steel spaceframe — including welding seatbelt mounts.",
      toolsSkills: [
        "FSAE rules & chassis design",
        "4140 chromoly steel",
        "Tube notching & jigging",
        "Structural welding"
      ],
      resultMetrics:
        "Completed and raced Car #108 with the Benedictine College Motorsports team at the 2025–26 Formula SAE competition.",
      linksMedia: [
        { label: "Team & frame photos in Details", type: "note" }
      ],
      details: {
        designNotes: [
          "Helped design the tubular spaceframe chassis to meet FSAE rules requirements.",
          "Fabricated the 4140 chromoly steel frame through hands-on tube notching, jigging, and welding, including welding seatbelt mounts."
        ]
      }
    },
    {
      id: "automated-cistern-gauge",
      title: "Automated Cistern Gauge Reader — Freelance IoT Product",
      subtitle: "End-to-End Client Build Shipped Cross-Country",
      status: "Shipped & Deployed",
      statusType: "completed",
      date: "Freelance",
      coverImage: "assets/images/Cistern Reader Cover.jpg",
      coverFit: "cover",
      coverAlt: "Side-by-side exterior and internal views of the 3D-printed Raspberry Pi cistern gauge camera enclosure",
      gallery: [
        {
          src: "assets/images/Cistern Reader Device.png",
          caption: "Self-contained 3D-printed enclosure designed for cross-country shipping and customer self-installation"
        },
        {
          src: "assets/images/Cistern Reader Internals.png",
          caption: "Internal Raspberry Pi, camera module, and custom illumination layout"
        },
        {
          src: "assets/images/Cistern Reader Example.jpg",
          caption: "Example automated gauge capture illuminated inside the dark cistern"
        }
      ],
      summary:
        "End-to-end freelance Raspberry Pi + Flask IoT camera monitor for an analog water gauge — built at home, documented for customer self-setup, and shipped across the country.",
      highlightMetric:
        "Managed client scope & budget; deployed remotely across the country with zero on-site debugging.",
      tags: ["Embedded", "Prototyping", "CAD", "Software"],
      filterCategories: ["Embedded", "Prototyping", "CAD", "Software"],
      problem:
        "Automate remote water-level checks for a client's analog cistern gauge with a system rugged and intuitive enough to ship across the country and be installed without on-site support.",
      whatIBuilt:
        "Managed client requirements and budget end-to-end: designed a 3D-printed enclosure with a Raspberry Pi, camera, and custom lighting, built a Flask web interface with scheduling and Email/SMS alerts (plus offline retry), and wrote customer setup and troubleshooting documentation.",
      toolsSkills: [
        "Client scope & budgeting",
        "Raspberry Pi & Flask",
        "3D-printed enclosure",
        "Setup documentation"
      ],
      resultMetrics:
        "Built at home, shipped across the country, and deployed remotely by the client using written setup documentation — running scheduled gauge captures and automated email/text alerts.",
      linksMedia: [
        {
          label: "GitHub: Cistern-Reader",
          url: "https://github.com/JamesFisher24/Cistern-Reader",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Managed client requirements, budget, hardware/software design, and post-delivery support.",
          "Because the unit was built at home and shipped across the country with no physical access for on-site debugging, prioritized a self-contained enclosure, automatic email retry across network drops, and clear customer setup documentation.",
          "Flask web UI lets the client view recent gauge photos, check disk space, adjust capture schedules, and manage Email/SMS alerts."
        ]
      }
    },
    {
      id: "engr-1520-sumo-bot",
      title: "ENGR-1520 — 1st Place Autonomous Sumo Bot",
      subtitle: "Benedictine College Intro to Engineering Design",
      status: "1st Place",
      statusType: "highlight",
      date: "Spring 2026",
      coverImage: "assets/images/First Place Sumo Bot.jpg",
      coverFit: "cover",
      coverAlt: "1st place autonomous sumo robot with bent cold-rolled steel wedge plow, sticky electrical-tape treads, and 3D-printed ultrasonic turret",
      gallery: [
        {
          src: "assets/images/First Place Sumo Bot.jpg",
          caption: "1st-place sumo robot with shop-bent cold-rolled steel wedge, 3D-printed SG90 ultrasonic scanner turret, and custom sticky electrical-tape wheel wrap"
        }
      ],
      summary:
        "Autonomous sumo robot pairing a bent cold-rolled steel wedge and 3D-printed ultrasonic servo turret with sticky rolled electrical-tape wheel treads that eliminated wheel slip.",
      highlightMetric:
        "1st Place · Sticky electrical-tape tire wrap stalled the drive motors before the wheels ever slipped.",
      tags: ["Robotics", "Prototyping", "Embedded", "Fabrication"],
      filterCategories: ["Robotics", "Prototyping", "Embedded", "Fabrication"],
      problem:
        "Build and program an autonomous sumo robot that maximizes pushing traction, gets underneath opponents, and stays inside the ring.",
      whatIBuilt:
        "Engineered high-grip tires by rolling electrical tape into a sticky tube wound around the wheels (so the motors would stall before the tires ever slipped), shop-bent a cold-rolled steel wedge plow, 3D-printed a servo-sweeping ultrasonic turret, and wrote autonomous Arduino/C++ search and edge-avoidance code.",
      toolsSkills: [
        "Traction optimization",
        "Sheet-metal bending",
        "3D-printed sensor turret",
        "Arduino / C++"
      ],
      resultMetrics:
        "1st Place in the ENGR-1520 sumo competition; custom sticky-tape wheel wrap eliminated wheel slip completely (motors stalled before losing grip).",
      linksMedia: [
        { label: "Build photo in Details", type: "note" }
      ],
      details: {
        designNotes: [
          "Key Advantage — Traction: Rolled electrical tape sticky-side-out into a tube and wrapped it around the rubber wheels, giving enough grip that the drive motors would stall before the wheels slipped.",
          "Fabricated a low-clearance bent cold-rolled steel wedge plow in the shop to lift opponent wheels.",
          "3D-printed a custom SG90 servo turret for an ultrasonic rangefinder paired with autonomous opponent tracking and ring-edge avoidance in Arduino/C++."
        ]
      }
    }
  ],

  coursework: {
    completed: [
      { code: "MATH 2300", title: "Calculus III" },
      { code: "MATH 3100", title: "Differential Equations" },
      { code: "PHYS 2100 / 2110", title: "Classical Physics I & II" },
      { code: "ENGR 1500", title: "Technical Drawing" },
      { code: "ENGR 1520", title: "Intro to Engineering Design" },
      { code: "ENGR 2000", title: "Computer Applications in Engineering" },
      { code: "MENG 3180", title: "Manufacturing Processes Lab I" },
      { code: "ENGR 2300", title: "Statics" },
      { code: "ENGR 3500", title: "Materials Science" },
      { code: "ENGR 3150", title: "Engineering Statistics" }
    ],
    inProgress: [
      { code: "ENGR 2310", title: "Dynamics", term: "Spring 2027" },
      { code: "ENGR 2320", title: "Mechanics of Materials", term: "Spring 2027" },
      { code: "ENGR 3250", title: "Thermodynamics", term: "Spring 2027" },
      { code: "ENGR 3170", title: "Engineering Economy", term: "Spring 2027" }
    ]
  },

  skillsMatrix: [
    {
      category: "Shop Machines & Fabrication",
      lead: "Hands-on metalworking, machining & additive manufacturing",
      groups: [
        {
          label: "Machining & Metal",
          chips: [
            "CNC Milling / Machining",
            "CNC & Manual Lathe",
            "MIG & TIG Welding",
            "Plasma Cutting",
            "Metal Casting",
            "Sheet-Metal Bending",
            "4140 Chromoly Fabrication"
          ]
        },
        {
          label: "Additive & Wood",
          chips: [
            "Extensive 3D Printing",
            "Multi-Material Custom G-Code",
            "Woodworking",
            "1:1 Fixture & Jig Building"
          ]
        }
      ]
    },
    {
      category: "CAD, Analysis & Simulation",
      lead: "Parametric design, structural modeling & test validation",
      groups: [
        {
          label: "CAD & Drawings",
          chips: [
            "Onshape",
            "Autodesk Inventor",
            "FreeCAD",
            "Engineering Drawings",
            "Custom Gear & Worm-Drive Design"
          ]
        },
        {
          label: "Analysis",
          chips: [
            "MATLAB / Simulink",
            "FEA",
            "Force-Moment Analysis",
            "Experimental Data Correlation",
            "Parabolic Regression"
          ]
        }
      ]
    },
    {
      category: "Embedded, Controls & Robotics",
      lead: "Custom PCBs, real-time kinematics & autonomous vehicles",
      groups: [
        {
          label: "Hardware & Platforms",
          chips: [
            "Custom PCB Design & Soldering",
            "Raspberry Pi Pico (MicroPython)",
            "Raspberry Pi Zero 2 W",
            "ESP32",
            "Arduino",
            "Control Panel Wiring & Sensors"
          ]
        },
        {
          label: "Autonomy & Control",
          chips: [
            "ArduPilot & MAVLink",
            "PID Feedback Control",
            "Hand-Written Inverse Kinematics",
            "AprilTag Computer Vision"
          ]
        }
      ]
    },
    {
      category: "Software, Cloud & Leadership",
      lead: "Production tooling, DevOps pipelines & team execution",
      groups: [
        {
          label: "Software & Cloud",
          chips: [
            "Python",
            "Flask",
            "C++",
            "Docker",
            "AWS",
            "Infrastructure as Code (IaC)",
            "CI/CD Pipelines",
            "Git",
            "AI-Assisted Engineering (Spec-Driven & Verified)"
          ]
        },
        {
          label: "Leadership",
          chips: [
            "FTC Team Co-Founder & Captain",
            "CAD Migration & Training",
            "Client Scoping & Budgeting",
            "Technical Documentation"
          ]
        }
      ]
    }
  ]
};
