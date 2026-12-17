/**
 * Single source of truth for James Fisher's Engineering Portfolio.
 * Verified facts only — sourced from Portfolio Brief, Resume, GitHub repos, and user confirmation.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "James Fisher",
    degree: "B.S. Mechanical Engineering",
    institution: "Benedictine College, Atchison, KS",
    expectedGraduation: "May 2029",
    email: "james.francis.fisher@gmail.com",
    github: "https://github.com/JamesFisher24",
    githubHandle: "github.com/JamesFisher24",
    domain: "projects.fisherlabs.org",
    location: "Winfield, IL (DuPage County / Western Chicago Suburbs)",
    fePrep: {
      status: "Preparing for the FE Exam (NCEES)",
      benchmark:
        "Scored 18/20 (90%) on an FE-style Materials quiz in ENGR-3500 at 1.3 min/question."
    },
    internshipTarget: {
      term: "Summer 2027",
      roles:
        "Hands-on mechanical design, robotics, R&D prototyping, electro-mechanical/mechatronics, automation, and materials/testing"
    }
  },

  filterTags: [
    "All",
    "CAD",
    "Prototyping",
    "Embedded",
    "Simulation",
    "Materials",
    "Robotics",
    "Failure Analysis"
  ],

  projects: [
    {
      id: "wm-international-internship",
      title: "Mechanical Engineering Internship — WM International Engineering",
      subtitle: "Lisle, IL · Defense, Aerospace & Alternative Fuels",
      status: "Completed (Repeat Internship)",
      statusType: "completed",
      date: "[TBD: dates/terms]",
      tags: ["CAD", "Prototyping", "Simulation", "Testing", "Technical Writing"],
      filterCategories: ["CAD", "Prototyping", "Simulation"],
      problem:
        "Support high-reliability defense, aerospace, and alternative-fuel propulsion contracts requiring ruggedized test hardware, validated injector flow simulations, and precision aviation fuel flow calibration.",
      whatIBuilt:
        "Completed three core engineering efforts under Dr. William de Ojeda (PhD, Mechanical Engineering): designed and CNC-machined a ruggedized U.S. Army generator test bench enclosure and control panel; built closed-loop MATLAB dynamic flow-rate simulations for synthetic Dimethyl Ether (DME) fuel injectors; and conducted fuel flow meter calibration for DeltaHawk jet engines.",
      toolsSkills: [
        "Industrial enclosure design",
        "CNC machining (aluminum)",
        "Sensor instrumentation & wiring",
        "MATLAB / Simulink modeling",
        "Experimental data correlation",
        "Technical writing"
      ],
      resultMetrics:
        "Returned for a repeat internship; validated MATLAB DME injector pressure/velocity predictions directly against experimental rig pressure profiles and co-authored a research paper on alternative fuel delivery.",
      linksMedia: [
        { label: "[TBD: non-confidential photos or CAD screenshots]", type: "tbd" },
        { label: "[TBD: DME paper title/citation if public]", type: "tbd" }
      ],
      details: {
        mentorship:
          "Mentored by Dr. William de Ojeda (PhD in Mechanical Engineering; owner of WM International Engineering; robotics coach). Returned for repeat internship experience.",
        subProjects: [
          {
            name: "U.S. Army Generator Test Bench",
            points: [
              "Designed and manufactured the complete mechanical enclosure and integrated electrical control panel for an advanced engine-generator test setup.",
              "CNC-machined custom aluminum mounting brackets and sensor housings.",
              "Ruggedized to sustain continuous vibration and high duty-cycles."
            ]
          },
          {
            name: "Alternative Fuel Modeling (Dimethyl Ether / DME)",
            points: [
              "Built MATLAB dynamic flow-rate simulations modeling internal injector pressures and velocities for low-emission synthetic DME fuel.",
              "Validated simulations against experimental bench test runs using a closed-loop workflow: MATLAB Model → Rig Testing → Cross-Check Simulated vs. Observed Pressure Profiles → Optimization.",
              "Co-authored a research paper on alternative fuel delivery."
            ]
          },
          {
            name: "Aviation Fuel Flow Calibration",
            points: [
              "Conducted fuel flow meter accuracy testing and calibration for DeltaHawk jet engines."
            ]
          }
        ],
        mediaPlaceholder:
          "[TBD: Add non-confidential test bench / CNC bracket photos, CAD screenshots, or public paper link if cleared]"
      }
    },
    {
      id: "chess-machine",
      title: "Automatic Chess Machine — 4-Axis Cable-Driven Robot",
      subtitle: "Personal Electro-Mechanical & Custom PCB Build",
      status: "Actively in Progress",
      statusType: "in-progress",
      date: "Ongoing",
      coverImage: "assets/images/Chess Robot CAD inside.png",
      coverAlt: "Internal Onshape CAD cutaway of the 4-axis cable-driven chess robot showing corner motors, 64-sensor matrix, and central motherboard",
      gallery: [
        {
          src: "assets/images/Chess Robot CAD inside.png",
          caption: "Internal Onshape CAD showing 4-axis cable-driven corner actuators, 64-square magnetic sensor matrix, and central motherboard"
        },
        {
          src: "assets/images/Custom PCB for chess machine.jpg",
          caption: "Assembled and powered custom motherboard integrating Raspberry Pi Zero 2 W, Raspberry Pi Pico, and 4× L293D motor drivers"
        },
        {
          src: "assets/images/Chess Robot Cad.png",
          caption: "Exterior Onshape CAD assembly (refined across 6 mechanical iterations)"
        },
        {
          src: "assets/images/In Progress Chess Robot.jpg",
          caption: "Physical wooden board enclosure and laser-etched playing surface in progress"
        }
      ],
      tags: ["Robotics", "Embedded", "CAD", "Prototyping"],
      filterCategories: ["Robotics", "Embedded", "CAD", "Prototyping"],
      problem:
        "Design and fabricate a self-contained autonomous chessboard capable of sensing every piece and smoothly moving magnetic pieces beneath the board without external robotic arms.",
      whatIBuilt:
        "Engineered a 4-axis cable-driven parallel manipulator (CDPM) refined over 6 iterations in Onshape CAD (3D printing + woodworking), a custom motherboard PCB (Raspberry Pi Zero 2 W + Raspberry Pi Pico + 4× L293D drivers), a 64-sensor magnetic matrix with custom multiplexer circuit, and a MicroPython real-time kinematics engine.",
      toolsSkills: [
        "Onshape CAD (6 iterations)",
        "Custom PCB design & soldering",
        "Raspberry Pi Pico & Zero 2 W",
        "MicroPython (@micropython.native)",
        "4-axis CDPM kinematics",
        "3D printing & woodworking"
      ],
      resultMetrics:
        "Powered-on custom motherboard verified; MicroPython engine uses quadratic spool-radius compensation, bit-packed bytearray step playback, gc.disable() timing control, and segmented MultiLineMove buffering for jitter-free Pico execution.",
      linksMedia: [
        {
          label: "GitHub: Chess-Machine",
          url: "https://github.com/JamesFisher24/Chess-Machine",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "4-axis cable-driven parallel manipulator (CDPM) moves an under-board electromagnet end-effector across 2D Cartesian board space.",
          "Real-time kinematics maps integer ranks/files (1–8) to physical mm coordinates and 4-axis cable lengths via Pythagorean geometry, with quadratic polynomial compensation for dynamic spool-radius changes.",
          "MicroPython firmware optimized with @micropython.native JIT stepping, pre-calculated bit-packed bytearray step sequences, MultiLineMove segment buffering for Pico RAM safety, gc.disable() during critical stepping, and an asynchronous UART ACK protocol.",
          "Hardware stack: custom motherboard PCB hosting Raspberry Pi Zero 2 W, Raspberry Pi Pico, and 4× L293D motor drivers, paired with a 64-sensor magnetic matrix and custom multiplexer."
        ]
      }
    },
    {
      id: "autonomous-delivery-drone",
      title: "Autonomous Delivery Drone (<$500)",
      subtitle: "Project Lead (2-Person Team) · GPS Waypoints & AprilTag Vision",
      status: "Completed / Active",
      statusType: "highlight",
      date: "2025 – 2026",
      coverImage: "assets/images/Drone.jpeg",
      coverAlt: "Custom quadcopter in flight carrying two Red Bull cans with a front-mounted Raspberry Pi Camera",
      gallery: [
        {
          src: "assets/images/Drone.jpeg",
          caption: "Flight test of the custom quadcopter carrying a dual-can payload with front-mounted Raspberry Pi Camera and telemetry antenna"
        }
      ],
      tags: ["Robotics", "Embedded", "Prototyping", "CAD"],
      filterCategories: ["Robotics", "Embedded", "Prototyping", "CAD"],
      problem:
        "Design, build, and program a fully autonomous short-range delivery quadcopter for under $500 capable of GPS waypoint navigation, computer-vision target identification, and payload delivery.",
      whatIBuilt:
        "Led a 2-person team to assemble and tune a custom quadcopter using a companion-computer architecture: a Raspberry Pi Zero 2 W + Pi Camera ('Brain') running Python mission logic and AprilTag detection over UART/MAVLink to a Matek H743-SLIM flight controller running ArduPilot ('Spine'), plus an HC-12 secondary radio and custom payload rig.",
      toolsSkills: [
        "ArduPilot & Matek H743-SLIM",
        "Raspberry Pi Zero 2 W & Pi Camera",
        "MAVLink over UART & HC-12 RF",
        "Python & AprilTag computer vision",
        "Quadcopter integration & PID tuning",
        "Payload mounting & flight testing"
      ],
      resultMetrics:
        "Built under a $500 budget and flight-tested with live payload (dual Red Bull cans), separating high-level AprilTag/mission logic on the Pi Zero 2 W from real-time GPS/IMU stabilization on ArduPilot.",
      linksMedia: [
        {
          label: "GitHub: drone",
          url: "https://github.com/JamesFisher24/drone",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Project Lead alongside one teammate, driving mechanical assembly, power/FC/ESC integration, companion-computer architecture, and flight testing.",
          "High-Level Controller ('Brain'): Raspberry Pi Zero 2 W processes Pi Camera feeds for AprilTag target detection, runs mission logic, and sends navigation commands.",
          "Low-Level Controller ('Spine'): Matek H743-SLIM running ArduPilot handles real-time flight stabilization, motor outputs, GPS, and IMU fusion.",
          "Communications: UART MAVLink bridge between companion computer and flight controller, backed by an HC-12 radio module for secondary telemetry and emergency manual override."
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
      coverAlt: "Completed 28.6 g basswood Warren truss bridge prior to load testing",
      gallery: [
        {
          src: "assets/images/Statics Bridge.jpg",
          caption: "Completed 28.6 g basswood Warren truss bridge built from twenty-two 1/8-inch square sticks over a 1:1 painter's-tape jig"
        }
      ],
      tags: ["Structural Design", "CAD", "Prototyping", "Testing", "Failure Analysis"],
      filterCategories: ["CAD", "Prototyping", "Failure Analysis"],
      problem:
        "Design, build, and test the highest-efficiency basswood bridge meeting strict dimensional constraints and a rolling ping-pong ball clearance check.",
      whatIBuilt:
        "Constructed a 28.6 g Warren truss bridge from twenty-two 1/8-inch square basswood sticks using Loctite Super Glue and a 1:1 technical drawing jig (sticky-side-up painter's tape). Added leg cross-members after initial plan review to resist torsional failure modes identified in prior-year research.",
      toolsSkills: [
        "Statics & truss analysis",
        "1:1 technical drawing & jig fabrication",
        "Precision basswood assembly",
        "Structural load testing",
        "Post-test failure analysis"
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
          "Warren truss selected for simplicity and strength-to-weight efficiency.",
          "Added cross-members in bridge legs after initial plan submission to resist torsional failure modes identified in prior-year research.",
          "Used Loctite Super Glue for fast curing and minimal glue mass.",
          "Constructed from 1/8-inch square basswood sticks (22 total 1-ft sticks), Exacto-cut and aligned over a 1:1 technical drawing using sticky-side-up painter's tape as a jig.",
          "Passed dimensional inspection and ping-pong ball rolling guide-rail test."
        ],
        failureAnalysis: [
          "Roadbed bottom cross-members failed at load application while the main truss structure stayed intact.",
          "Recommended doubling roadbed cross-members and gluing guide rails at every joint in future iterations."
        ]
      }
    },
    {
      id: "competitive-robotics",
      title: "FIRST Tech Challenge Robotics — Team 19168 Captain & Lead Designer",
      subtitle: "6 Years Competitive Robotics · Coached by Dr. William de Ojeda",
      status: "98th Percentile Worldwide",
      statusType: "highlight",
      date: "6 Years (4 HS Seasons)",
      coverImage: "assets/images/FTC 2024-25 CAD.png",
      coverAlt: "CAD render of FTC Team 19168 competition robot with vertical linear slide lift, mecanum drive, and extending multi-axis claw",
      gallery: [
        {
          src: "assets/images/FTC 2024-25 CAD.png",
          caption: "2024–25 FTC Team 19168 ('TOTUS 1 TUUS') full robot CAD assembly featuring mecanum drivetrain, vertical linear slides, and multi-axis claw"
        }
      ],
      tags: ["Robotics", "CAD", "Prototyping", "Simulation", "Mechatronics"],
      filterCategories: ["Robotics", "CAD", "Prototyping", "Simulation"],
      problem:
        "Lead mechanical design, simulation, fabrication, and team workflow across four high-school FTC seasons to build competition-winning electro-mechanical robots under strict size and match-cycle limits.",
      whatIBuilt:
        "Directed the full mechanical design lifecycle in Autodesk Inventor CAD, FEA, and force-moment analysis; redesigned the intake from a rubber wheel to a 5-servo multi-axis claw; engineered a PID-controlled lift mechanism; and led the team's CAD software migration and training.",
      toolsSkills: [
        "Autodesk Inventor & Onshape CAD",
        "FEA & force-moment analysis",
        "PID feedback control",
        "3D printing & CNC prototyping",
        "Team leadership & technical portfolios"
      ],
      resultMetrics:
        "Qualified for the State Championship all 4 high-school seasons, won State-level Rookie of the Year, and scored in the 98th percentile worldwide. Intake redesign cut pickup time from 10s to 6s (+30 est. pts/match); PID lift hit 100% success rate in final season.",
      linksMedia: [
        {
          label: "2025 FTC Engineering Portfolio (PDF)",
          url: "assets/docs/Portfolio 2025.pptx.pdf",
          type: "link"
        },
        {
          label: "2024 FTC Engineering Portfolio (PDF)",
          url: "assets/docs/Portfolio 2024 FINAL.pdf",
          type: "link"
        }
      ],
      details: {
        mentorship:
          "6 years in competitive robotics coached by Dr. William de Ojeda (PhD, Mechanical Engineering), serving as Team Captain & Lead Designer for Team 19168.",
        designNotes: [
          "Led high-school FTC team through four consecutive seasons, qualifying for the State Championship every year, winning State-level Rookie of the Year, and scoring in the 98th percentile globally.",
          "Directed the mechanical design lifecycle using Autodesk Inventor CAD, Finite Element Analysis (FEA), and force-moment calculations.",
          "Spearheaded an intake redesign from a rubber wheel to a 5-servo multi-axis claw, reducing average pickup time from 10 seconds to 6 seconds and increasing scoring potential by an estimated 30 points per match.",
          "Achieved a 100% success rate with a PID-controlled lift mechanism in the final season, optimized through cost-benefit and force analysis.",
          "Led the transition to updated CAD software and trained teammates to improve collaboration."
        ]
      }
    },
    {
      id: "automated-cistern-gauge",
      title: "Automated Cistern Water Monitoring System",
      subtitle: "Freelance End-to-End IoT Client Project",
      status: "Deployed to Client",
      statusType: "completed",
      date: "Completed",
      coverImage: "assets/images/Cistern Reader Device.png",
      coverAlt: "3D-printed Raspberry Pi cistern gauge camera enclosure",
      gallery: [
        {
          src: "assets/images/Cistern Reader Device.png",
          caption: "Custom 3D-printed enclosure housing the Raspberry Pi, camera module, and illumination LEDs"
        },
        {
          src: "assets/images/Cistern Reader Internals.png",
          caption: "Internal hardware layout with Raspberry Pi, PiCamera2 module, and GPIO-controlled LED lighting"
        },
        {
          src: "assets/images/Cistern Reader Example.jpg",
          caption: "Example automated capture of the analog cistern water level gauge illuminated inside the dark tank"
        }
      ],
      tags: ["Embedded", "Prototyping", "CAD", "Automation"],
      filterCategories: ["Embedded", "Prototyping", "CAD"],
      problem:
        "Eliminate manual physical checks of an analog water-level gauge inside a dark cistern by delivering a reliable, remotely monitorable IoT camera and alerting system for a client.",
      whatIBuilt:
        "Managed the full product lifecycle from requirements to installation and support: designed a 3D-printed enclosure housing a Raspberry Pi (Debian 12), PiCamera2, and 2× GPIO-switched LEDs (pins 27 & 22), paired with a Flask web dashboard, cron scheduler, and automated Email/SMS-MMS alerts with offline retry queuing.",
      toolsSkills: [
        "Raspberry Pi & PiCamera2",
        "Python & Flask web UI",
        "3D-printed enclosure design",
        "GPIO LED flash control",
        "python-crontab & Email/SMS alerts",
        "Client project management"
      ],
      resultMetrics:
        "Delivered and installed end-to-end for a paying client with automated scheduled captures (hourly/daily/weekly/monthly), remote gallery & disk-space monitoring, and resilient emailRetry.py delivery across network drops.",
      linksMedia: [
        {
          label: "GitHub: Cistern-Reader",
          url: "https://github.com/JamesFisher24/Cistern-Reader",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Owned client requirements gathering, mechanical/electrical design, software development, installation, and post-release support.",
          "Hardware: Raspberry Pi running Debian 12 (Bookworm), PiCamera2 module, and 2× LEDs on GPIO pins 27 & 22 triggered as a flash inside the dark cistern.",
          "Web Interface (Flask): Displays capture gallery, checks Pi disk space, edits python-crontab schedules directly from the browser, and updates recipient email/SMS settings.",
          "Reliability: Includes an emailRetry.py queue/retry daemon so alerts and images are delivered even after intermittent network outages."
        ]
      }
    },
    {
      id: "engr-1520-sumo-bot",
      title: "ENGR-1520 Shop & Robotics Lab — 1st Place Sumo Bot",
      subtitle: "Benedictine College (Spring 2026, Group B4/B14)",
      status: "1st Place",
      statusType: "highlight",
      date: "Spring 2026",
      coverImage: "assets/images/First Place Sumo Bot.jpg",
      coverAlt: "1st place autonomous sumo robot with bent cold-rolled steel wedge plow and 3D-printed servo ultrasonic turret",
      gallery: [
        {
          src: "assets/images/First Place Sumo Bot.jpg",
          caption: "1st-place ENGR-1520 sumo robot featuring shop-fabricated cold-rolled steel wedge plow and 3D-printed SG90 ultrasonic scanner turret"
        }
      ],
      tags: ["Robotics", "Prototyping", "Embedded", "CAD"],
      filterCategories: ["Robotics", "Prototyping", "Embedded", "CAD"],
      problem:
        "Design, fabricate, and program an autonomous sumo robot capable of detecting and pushing opponents out of the ring while staying inside the boundary line.",
      whatIBuilt:
        "Fabricated a bent cold-rolled steel wedge plow in the machine/sheet-metal shop to get underneath opponent chassis, designed and 3D-printed a servo-sweeping SG90 ultrasonic sensor turret, and wrote autonomous opponent-tracking and ring-edge avoidance firmware in Arduino/C++.",
      toolsSkills: [
        "Sheet-metal bending & shop fabrication",
        "3D-printed sensor mounts",
        "Arduino / C++ autonomous control",
        "Ultrasonic & servo scanning",
        "Rapid prototyping"
      ],
      resultMetrics:
        "1st Place finish in the ENGR-1520 Shop & Robotics Lab sumo competition.",
      linksMedia: [
        { label: "Photo embedded above", type: "note" }
      ],
      details: {
        designNotes: [
          "Fabricated the low-clearance bent cold-rolled steel wedge plow in the machine/sheet-metal shop to lift opponent drive wheels on contact.",
          "Modeled and 3D-printed a custom mounting bracket for an SG90 micro-servo sweeping an ultrasonic rangefinder.",
          "Implemented autonomous search, opponent lock-on, ramming, and ring-edge avoidance logic on the Parallax/Arduino platform."
        ]
      }
    },
    {
      id: "fsae-chassis",
      title: "Formula SAE (FSAE) — Tubular Spaceframe Chassis Fabrication",
      subtitle: "Structural Tube Notching, Jigging & Welding",
      status: "Fabricated",
      statusType: "completed",
      date: "[TBD: season/year]",
      coverImage: "assets/images/FSAE Chassis.jpg",
      coverAlt: "Painted welded tubular steel Formula SAE spaceframe chassis hanging in paint booth",
      gallery: [
        {
          src: "assets/images/FSAE Chassis.jpg",
          caption: "Completed welded tubular spaceframe FSAE chassis after coating in the paint booth"
        }
      ],
      tags: ["Prototyping", "Structural Design", "Materials"],
      filterCategories: ["Prototyping", "Materials"],
      problem:
        "Fabricate a dimensionally accurate, triangulated tubular spaceframe chassis meeting Formula SAE structural and rules-compliance geometry.",
      whatIBuilt:
        "Performed hands-on tube notching, fixture jigging, and welding fabrication for the triangulated tubular spaceframe chassis.",
      toolsSkills: [
        "Tube notching & fit-up",
        "Chassis jigging & alignment",
        "Structural welding",
        "Metal fabrication"
      ],
      resultMetrics:
        "Completed full welded spaceframe chassis through coating. [TBD: team/year, tubing alloy, or chassis mass if publishing].",
      linksMedia: [
        { label: "[TBD: additional FSAE specs or CAD if available]", type: "tbd" }
      ],
      details: {
        designNotes: [
          "Hands-on fabrication focused on tube notching, jigging/fixturing, and welding of the triangulated FSAE tubular spaceframe.",
          "[TBD: add team name, competition year, tubing material/spec, or torsional stiffness test data if desired]."
        ]
      }
    },
    {
      id: "comet-1-failure-analysis",
      title: "ENGR-3500 Materials — de Havilland Comet 1 Failure Analysis",
      subtitle: "Academic Technical Case Study (Dr. LeBoeuf)",
      status: "Completed Case Study",
      statusType: "completed",
      date: "Nov 2026",
      tags: ["Materials", "Failure Analysis", "Technical Writing"],
      filterCategories: ["Materials", "Failure Analysis"],
      problem:
        "Investigate the root metallurgical, structural, and testing causes behind the 1954 de Havilland Comet 1 (G-ALYP / G-ALYY) explosive decompression accidents.",
      whatIBuilt:
        "Authored a structured failure-analysis case study examining thin aluminum alloy fuselage construction (D.T.D. 546 & 746), cyclic pressurization fatigue cracking at countersunk bolt holes near top ADF windows, fracture toughness limits, and the impact of prior 2x proof-pressure testing.",
      toolsSkills: [
        "Materials science",
        "Fatigue & fracture toughness analysis",
        "Failure mode investigation",
        "Technical writing"
      ],
      resultMetrics:
        "Documented how prior 2x proof-pressure plastic deformation altered fatigue life (failure at ~900 cycles vs. 3,000 tested) and traced the resulting industry shift toward fail-safe aircraft design.",
      linksMedia: [
        {
          label: "Comet 1 Failure Analysis Report (PDF)",
          url: "assets/docs/de Havilland Comet (1).pdf",
          type: "link"
        }
      ],
      details: {
        technicalCoverage: [
          "Thin aluminum alloy fuselage construction (D.T.D. 546 & 746).",
          "Cyclic pressurization fatigue cracking at countersunk bolt holes near top ADF windows.",
          "Fracture toughness limitations and crack propagation behavior.",
          "Effect of prior 2x proof-pressure test plastic deformation (failure at ~900 cycles vs. 3,000 tested).",
          "Industry shift toward fail-safe aircraft design."
        ]
      }
    },
    {
      id: "autonomous-ai-hardware-design",
      title: "Autonomous AI Hardware Design System",
      subtitle: "Concept / Planned Architecture Roadmap",
      status: "Concept / Roadmap",
      statusType: "concept",
      date: "Planned Architecture",
      tags: ["Embedded", "Automation", "PCB/KiCad", "CAD/FreeCAD", "Software"],
      filterCategories: ["Embedded", "CAD"],
      problem:
        "Bridge natural-language hardware requirements to manufacturing-ready PCB files (Gerbers/BOM) and matched 3D-printable enclosures (STEP/STL) through an automated, DRC-validated toolchain.",
      whatIBuilt:
        "Defined a 5-phase multi-agent architecture (planned roadmap, not yet deployed) connecting Python SKiDL schematic capture, LCSC/easyeda2kicad sourcing, KiCad pcbnew + Freerouting/Quilter layout, KiCad CLI STEP handoff, and FreeCAD parametric enclosure macros.",
      toolsSkills: [
        "Python SKiDL",
        "KiCad pcbnew & CLI",
        "LCSC / easyeda2kicad",
        "Freerouting / Quilter",
        "FreeCAD Python macros"
      ],
      resultMetrics:
        "Planned 5-phase electro-mechanical pipeline with headless DRC validation and automated PCB-to-enclosure collision checking. [TBD: prototype status / GitHub repo link].",
      linksMedia: [
        { label: "[TBD: GitHub repo link or prototype status]", type: "tbd" },
        { label: "[TBD: architecture diagram SVG/PNG]", type: "tbd" }
      ],
      details: {
        disclaimer:
          "Status Note: This entry documents a planned multi-agent architecture and toolchain roadmap rather than a completed hardware release.",
        roadmapTable: [
          {
            phase: "Phase 1",
            stage: "Schematic Capture",
            output: "Python SKiDL code generation → KiCad netlist (.net)"
          },
          {
            phase: "Phase 2",
            stage: "Sourcing & Libraries",
            output: "LCSC API query → easyeda2kicad → local footprint and 3D STEP caching"
          },
          {
            phase: "Phase 3",
            stage: "PCB Layout & Routing",
            output:
              "KiCad pcbnew Python API placement → .dsn export to Freerouting/Quilter → headless DRC validation loop"
          },
          {
            phase: "Phase 4",
            stage: "Electro-Mechanical Handoff",
            output:
              "KiCad CLI STEP export + JSON Mechanical Constraints Manifest with port/mounting hole coordinates"
          },
          {
            phase: "Phase 5",
            stage: "Parametric Enclosure",
            output:
              "FreeCAD Python macros importing PCB STEP for collision checking, generating standoffs and I/O cutouts, exporting STL/STEP"
          }
        ],
        mediaPlaceholder:
          "[TBD: Add architecture pipeline SVG/PNG diagram and link prototype repository once public]"
      }
    }
  ],

  courseworkLabs: [
    {
      course: "PHYS 2111",
      title: "Wheatstone Bridge Lab",
      term: "Feb 2026",
      summary:
        "Precision resistance measurement and uncertainty analysis comparing Wheatstone bridge measurements against DMM readings. [TBD: key numerical error/uncertainty results if desired]."
    },
    {
      course: "ENGR-3500",
      title: "FE-Style Materials Exam Benchmark",
      term: "Fall 2026",
      summary:
        "Scored 18/20 (90%) on an NCEES FE-style Materials quiz at an average pace of 1.3 minutes/question as part of ongoing FE Exam preparation."
    }
  ],

  skillsMatrix: [
    {
      category: "CAD & Mechanical Fabrication",
      items: [
        "Onshape, Autodesk Inventor & FreeCAD",
        "CNC machining (custom aluminum brackets & sensor housings)",
        "3D printing, sheet-metal bending, welding & woodworking",
        "Industrial enclosure design, FSAE tube notching/jigging & 1:1 truss jigs"
      ]
    },
    {
      category: "Analysis & Simulation",
      items: [
        "Finite Element Analysis (FEA) & force-moment analysis",
        "MATLAB / Simulink dynamic flow-rate & pressure modeling",
        "Closed-loop simulation vs. experimental rig validation",
        "Statics, structural efficiency & measurement uncertainty analysis"
      ]
    },
    {
      category: "Embedded, Robotics & Software",
      items: [
        "Custom PCB design & manufacturing (multiplexers, motherboards)",
        "Raspberry Pi Pico (MicroPython), Pi Zero 2 W, Arduino & ArduPilot/MAVLink",
        "PID feedback control, AprilTag computer vision & sensor instrumentation",
        "Python, Flask, Android app development, Git, Docker & AWS"
      ]
    },
    {
      category: "Materials, Testing & Leadership",
      items: [
        "Full-scale structural failure testing & fatigue/fracture analysis",
        "Aviation fuel flow meter accuracy testing & calibration",
        "FTC Robotics Team Captain & Lead Designer (6 years; 98th percentile globally)",
        "Client project management, technical papers & engineering portfolios"
      ]
    }
  ]
};
