/**
 * Single source of truth for James Fisher's Engineering Portfolio.
 * Tight, high-signal engineering copy — verified facts only, zero filler.
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "James Fisher",
    degree: "B.S. Mechanical Engineering",
    institution: "Benedictine College",
    expectedGraduation: "May 2029",
    gpa: "3.7 / 4.0",
    honors: "Dean's List",
    email: "james.francis.fisher@gmail.com",
    github: "https://github.com/JamesFisher24",
    githubHandle: "github.com/JamesFisher24",
    linkedin: "https://www.linkedin.com/in/jamesfisher24/",
    domain: "projects.fisherlabs.org",
    location: "Winfield, IL (Chicago Suburbs)"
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
      subtitle: "Lisle, IL · Propulsion, Defense & Alternative Fuels",
      status: "Industry Internship",
      statusType: "completed",
      date: "Summer 2024",
      coverImage: "assets/images/WMI CAD vs Build.jpg",
      coverFit: "cover",
      coverAlt: "Side-by-side comparison of the CAD assembly and fabricated U.S. Army generator engine test bench",
      gallery: [
        {
          src: "assets/images/WMI Test Bench Work.jpg",
          caption: "Testing and wiring the engine-generator control panel on the bench"
        },
        {
          src: "assets/images/WMI Engine Test Bench CAD.jpg",
          caption: "CAD assembly of the mobile engine test bench frame and control panel"
        },
        {
          src: "assets/images/WMI Engine Test Bench.jpg",
          caption: "Completed aluminum-extrusion test bench with engine mounting and control panel"
        }
      ],
      summary:
        "Designed and built a mobile engine test bench frame for a U.S. Army generator project — owning engine mounting, control panel fabrication and wiring, and RPM sensing — and built MATLAB fuel-injector flow simulations for synthetic DME fuel.",
      highlightMetric:
        "Delivered the U.S. Army generator test bench and contributed validated MATLAB DME injector simulations to a co-authored research paper.",
      tags: ["CAD", "Simulation", "Fabrication"],
      problem:
        "Build a rugged mobile test bench and control panel for a U.S. Army engine-generator test setup, and model Dimethyl Ether (DME) fuel-injector flow behavior against experimental rig data.",
      whatIBuilt:
        "Designed and fabricated the aluminum-extrusion test bench frame, CNC-machined custom aluminum mounting hardware, wired the control panel and engine RPM sensor, and built MATLAB dynamic flow-rate simulations validated against bench test runs.",
      toolsSkills: [
        "Mechanical CAD",
        "CNC Machining",
        "Control Panel Wiring",
        "MATLAB / Simulink",
        "Test Rig Validation"
      ],
      resultMetrics:
        "Delivered the working U.S. Army engine-generator test bench and contributed the validated MATLAB DME injector simulations to a co-authored alternative fuels research paper.",
      linksMedia: [
        { label: "3 build & CAD photos in Details", type: "note" }
      ],
      details: {
        subProjects: [
          {
            name: "U.S. Army Engine-Generator Test Bench",
            points: [
              "Designed and built a mobile aluminum-extrusion frame to mount and run the engine-generator assembly under continuous vibration.",
              "Owned engine mounting hardware, control panel fabrication and electrical wiring, and engine RPM sensor integration.",
              "CNC-machined custom aluminum brackets and mounting components."
            ]
          },
          {
            name: "Dimethyl Ether (DME) Fuel-Injector Simulations",
            points: [
              "Built MATLAB dynamic flow-rate simulations modeling internal injector pressures and velocities for low-emission synthetic DME fuel.",
              "Correlated simulated pressure curves against experimental bench test runs to validate model accuracy.",
              "Contributed the simulation results to a co-authored research paper on alternative fuel delivery."
            ]
          }
        ]
      }
    },
    {
      id: "cleo-communications-internship",
      title: "Software & Cloud Infrastructure Intern — Cleo Communications",
      subtitle: "Remote · Diagnostics Tooling & Cloud Infrastructure",
      status: "Industry Internship",
      statusType: "completed",
      date: "Summer 2026",
      summary:
        "Built and maintained backend and frontend diagnostics tools for large-scale enterprise infrastructure using Docker, AWS, Infrastructure as Code (IaC), and CI/CD pipelines.",
      highlightMetric:
        "Shipped internal backend and frontend diagnostics tooling in a remote production environment verified through automated CI/CD pipelines.",
      tags: ["Software"],
      problem:
        "Build and maintain internal diagnostics tools and automated cloud workflows supporting large-scale enterprise integration infrastructure.",
      whatIBuilt:
        "Developed backend and frontend diagnostics tools across Docker, AWS, Infrastructure as Code (IaC), and CI/CD pipelines, verifying AI-assisted code changes against automated tests and pipeline checks.",
      toolsSkills: [
        "Diagnostics Tooling",
        "Docker & AWS",
        "Infrastructure as Code (IaC)",
        "CI/CD Pipelines",
        "Git"
      ],
      resultMetrics:
        "Delivered production backend and frontend diagnostics tooling while building fluency in AWS cloud infrastructure, IaC, and automated CI/CD verification.",
      linksMedia: [],
      details: {
        designNotes: [
          "Developed backend and frontend diagnostics tools to help engineers inspect and troubleshoot enterprise integration systems.",
          "Worked across Docker, AWS, Infrastructure as Code (IaC), Git, and automated CI/CD deployment pipelines.",
          "Used spec-driven AI coding workflows, validating generated code against automated CI/CD checks and tests."
        ]
      }
    }
  ],

  projects: [
    {
      id: "chess-machine",
      title: "Automatic Chess Machine — 4-Axis Cable-Driven Robot",
      subtitle: "Electro-Mechanical Design, Custom PCB & Real-Time Firmware",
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
          caption: "Custom 3D-printed worm-drive string reel — self-locking and pivoting to keep the cable aligned in a minimal footprint"
        },
        {
          src: "assets/images/Chess Robot CAD inside.png",
          caption: "Internal Onshape CAD showing the four corner actuators, 64-square magnetic sensor matrix, and central motherboard"
        },
        {
          src: "assets/images/Custom PCB for chess machine.jpg",
          caption: "Assembled custom motherboard integrating Raspberry Pi Zero 2 W, Raspberry Pi Pico, and motor drivers"
        },
        {
          src: "assets/images/Chess Robot Cad.png",
          caption: "Exterior CAD assembly designed to look like a traditional wooden chessboard"
        },
        {
          src: "assets/images/In Progress Chess Robot.jpg",
          caption: "Pre-finish board surface: multi-material wood-fiber 3D print framed in solid wood so both accept the same stain"
        }
      ],
      summary:
        "Autonomous chessboard engineered to look like a traditional wood board — hiding four custom pivoting worm-drive cable reels, a custom-designed motherboard PCB, a 64-sensor magnetic matrix, and hand-written MicroPython inverse kinematics inside a thin frame.",
      highlightMetric:
        "Iterated CoreXY → belt gantry → custom pivoting worm-drive reels with nonlinear spool compensation and a custom motherboard PCB.",
      tags: ["Robotics", "Embedded", "CAD", "Software"],
      filterCategories: ["Robotics", "Embedded", "CAD", "Software"],
      problem:
        "Build a fully automatic chessboard that looks like a classic wooden board, hiding all actuation, sensing, and electronics inside a thin enclosure.",
      whatIBuilt:
        "Iterated the drive mechanism through CoreXY and belt gantries before inventing a compact, self-locking 3D-printed worm-drive reel that pivots to stay aligned with the moving magnet. Built a custom motherboard PCB, a 64-sensor magnetic matrix, hand-written MicroPython inverse kinematics, and a wood-fiber 3D-printed playing surface framed in real wood.",
      toolsSkills: [
        "Onshape CAD",
        "Mechanism Design",
        "PCB Design",
        "MicroPython",
        "Inverse Kinematics",
        "3D Printing & Woodworking"
      ],
      resultMetrics:
        "Verified powered custom motherboard and smooth real-time motion planning with calibrated spool-diameter compensation to maintain positioning accuracy across the board.",
      linksMedia: [
        {
          label: "GitHub: Chess-Machine",
          url: "https://github.com/JamesFisher24/Chess-Machine",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Compact Actuation: After testing CoreXY and belt-driven gantries, designed a 3D-printed worm-drive cable reel that is non-backdrivable, houses the spool inside the gear to save space, and pivots on the motor axis so the cable always feeds straight.",
          "Precision Kinematics: Hand-wrote the MicroPython inverse kinematics engine on a Raspberry Pi Pico, adding a curve-fit spool-diameter model so piece placement stays accurate as string winds onto the reel.",
          "Custom Electronics: Designed and assembled a central motherboard combining a Raspberry Pi Zero 2 W, Raspberry Pi Pico, and motor drivers, wired to a 64-sensor magnetic detection matrix.",
          "Wood-Match Finish: Printed the playing surface on a single-extruder 3D printer using custom G-code filament swaps and wood-fiber filament so the top can be stained to match the solid wood frame."
        ]
      }
    },
    {
      id: "autonomous-delivery-drone",
      title: "Autonomous Delivery Drone (<$500)",
      subtitle: "Project Lead · College-Funded Discovery Project",
      status: "Completed",
      statusType: "highlight",
      date: "2025 – 2026",
      featured: true,
      coverImage: "assets/images/Drone.jpeg",
      coverFit: "cover",
      coverAlt: "Custom sub-$500 quadcopter in flight carrying a dual-can payload with a front-mounted Raspberry Pi Camera",
      gallery: [
        {
          src: "assets/images/Drone.jpeg",
          caption: "Flight test of the custom quadcopter carrying a dual-can payload with onboard Pi Camera"
        },
        {
          src: "assets/images/Drone Presentation.jpg",
          caption: "Benedictine College Discovery Day presentation showing the drone, wiring architecture, and thrust test data (2.3 kg max payload)"
        }
      ],
      summary:
        "Led a 2-person college-funded project to build an autonomous short-range delivery quadcopter for under $500 — combining ArduPilot GPS navigation and ESP32 Wi-Fi MAVLink telemetry with onboard Raspberry Pi AprilTag vision.",
      highlightMetric:
        "$485 total BOM (vs. $20k+ commercial systems) · 2.3 kg measured payload capacity · Flight-tested autonomously.",
      tags: ["Robotics", "Embedded", "Software"],
      filterCategories: ["Robotics", "Embedded", "Software"],
      problem:
        "Commercial delivery drones often cost over $20,000. Demonstrate that a custom quadcopter built for under $500 can handle GPS waypoint navigation and vision-guided precision delivery.",
      whatIBuilt:
        "Led mechanical assembly, flight-stack integration, and testing for a two-tier architecture: an ArduPilot flight controller handling stabilization, GPS waypoints, and ESP32 2.4 GHz Wi-Fi MAVLink telemetry, paired with a Raspberry Pi Zero 2 W and camera running AprilTag target detection.",
      toolsSkills: [
        "ArduPilot & MAVLink",
        "Raspberry Pi",
        "ESP32 Telemetry",
        "Computer Vision (Python)",
        "Flight Testing"
      ],
      resultMetrics:
        "Built for $485 total BOM with a measured 2.3 kg max carrying capacity; completed autonomous flight tests and presented live at Benedictine College Discovery Day.",
      linksMedia: [
        {
          label: "GitHub: drone",
          url: "https://github.com/JamesFisher24/drone",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Two-Tier Reliability: Separated flight-critical stabilization, GPS waypoint navigation, and FAA Remote ID on the ArduPilot controller from high-level vision and mission logic on the Raspberry Pi companion computer.",
          "Precision Landing & Delivery: Onboard Python vision detects AprilTag ground markers and sends real-time position corrections over UART MAVLink to guide landing.",
          "Telemetry & Testing: Used an ESP32 2.4 GHz Wi-Fi MAVLink link for ground telemetry; bench-tested thrust-vs-power to 2.3 kg max carrying capacity and flight-tested with live payload."
        ]
      }
    },
    {
      id: "fsae-chassis",
      title: "Benedictine College Formula SAE — Chassis Team",
      subtitle: "Tubular Steel Spaceframe Design & Fabrication",
      status: "2025–26 Season",
      statusType: "completed",
      date: "2025 – 2026",
      coverImage: "assets/images/FSAE Team.webp",
      coverFit: "cover",
      coverAlt: "Benedictine College Motorsports FSAE team with the 2025–26 car",
      gallery: [
        {
          src: "assets/images/FSAE Team.webp",
          caption: "Benedictine College Motorsports team with the 2025–26 Formula SAE car"
        },
        {
          src: "assets/images/FSAE Chassis.jpg",
          caption: "Welded 4140 chromoly tubular spaceframe chassis after coating"
        }
      ],
      summary:
        "Contributed to rules-compliant chassis design and hands-on 4140 chromoly steel fabrication — tube notching, fixture jigging, and welding including seatbelt mounts — for Benedictine College's 2025–26 Formula SAE race car.",
      highlightMetric:
        "Designed for FSAE structural rules and fabricated the welded 4140 chromoly tubular spaceframe.",
      tags: ["CAD", "Fabrication"],
      filterCategories: ["CAD", "Fabrication"],
      problem:
        "Design and fabricate a tubular steel spaceframe chassis complying with Formula SAE structural, safety, and driver-restraint rules.",
      whatIBuilt:
        "Helped verify chassis geometry against FSAE rulebook requirements and fabricated the 4140 chromoly steel spaceframe through hands-on tube notching, jigging, and welding (including seatbelt mounts).",
      toolsSkills: [
        "Chassis Design",
        "Tube Fabrication",
        "MIG & TIG Welding",
        "Jigging & Fixturing"
      ],
      resultMetrics:
        "Completed fabrication of the welded 4140 chromoly tubular spaceframe chassis for Benedictine College Motorsports' 2025–26 Formula SAE car.",
      linksMedia: [
        { label: "Team & frame photos in Details", type: "note" }
      ],
      details: {
        designNotes: [
          "Collaborated on chassis layout to satisfy Formula SAE structural and safety compliance rules.",
          "Hands-on fabrication of the 4140 chromoly tubular spaceframe: tube notching, fixture jigging, and structural welding including seatbelt mounting points."
        ]
      }
    },
    {
      id: "satpass-rf-lab",
      title: "SatPass RF Lab — VHF Weather Satellite Ground Station & 3D RF Analyzer",
      subtitle: "Custom-Built 3D RF Analyzer, DIY RHCP Turnstile Antenna & SDR Decoding",
      status: "Open Source",
      statusType: "completed",
      date: "2026",
      coverImage: "assets/images/SatPass RF Lab.jpg",
      coverFit: "cover",
      coverAlt: "SatPass RF Lab 3D Three.js interface showing USGS 3DEP LiDAR trees, buildings, VHF antenna radiation lobes, satellite pass arc, and measured vs. modeled gain curve",
      gallery: [
        {
          src: "assets/images/SatPass RF Lab.jpg",
          caption: "Custom-built SatPass RF Lab 3D interface: USGS 3DEP LiDAR trees and buildings, modeled crossed-turnstile radiation lobes, pass arc, and Auto-Fit gain-vs-elevation telemetry"
        },
        {
          src: "assets/images/RHCP Turnstile Antenna.jpg",
          caption: "DIY 137 MHz RHCP crossed-turnstile antenna built with copper-pipe elements, a custom 3D-printed center hub, coax phasing loop, and direct-mounted SDR"
        },
        {
          src: "assets/images/METEOR M2-4 Gulf Pass.jpg",
          caption: "Live METEOR M2-4 LRPT weather satellite imagery decoded over the U.S. and Gulf of Mexico (Panama City Beach, FL — May 23, 2026)"
        }
      ],
      summary:
        "Built a DIY RHCP crossed-turnstile antenna and RTL-SDR VHF ground station to receive live METEOR and NOAA weather satellites, then custom-built SatPass RF Lab — an open-source 3D Three.js + Python RF analyzer that validates real IQ recordings against 3D LiDAR/OSM site obstructions and EM ground-bounce physics.",
      highlightMetric:
        "Decoded full-color METEOR M2-4 imagery (Great Lakes to Gulf of Mexico) and validated real ground-bounce nulls & 3D LiDAR obstructions against analytical EM antenna models.",
      tags: ["Software", "Embedded"],
      filterCategories: ["Software", "Embedded"],
      problem:
        "137 MHz VHF weather-satellite passes experience sharp signal fades from nearby buildings, trees, and ground-reflection nulls. Needed both a capable DIY VHF receiving setup and an interactive way to correlate live SDR pass recordings with real 3D site geometry and antenna radiation physics.",
      whatIBuilt:
        "Built a right-hand circularly polarized (RHCP) crossed-turnstile antenna (and experimented with V-dipole configurations) paired with an RTL-SDR to capture and decode live METEOR M2-3/M2-4 LRPT and NOAA APT passes. Custom-built SatPass RF Lab from scratch — a zero-build local Python server and Three.js 3D studio that loads USGS 3DEP LiDAR/FEMA and OpenStreetMap 3D geometry, flags line-of-sight and 0.6× Fresnel zone hits, Doppler-locks .ziq/.wav IQ recordings via SGP4, and auto-fits 5 analytical EM antenna models with soil ground-bounce physics.",
      toolsSkills: [
        "RF & VHF Antennas",
        "Python & DSP (NumPy/SciPy)",
        "Three.js / WebGL",
        "SGP4 & LiDAR / OSM",
        "RTL-SDR & SatDump"
      ],
      resultMetrics:
        "Decoded crisp multi-state METEOR M2-4 weather satellite imagery spanning the Great Lakes to the Gulf of Mexico (including a standout pass from Panama City Beach, FL), validated measured ground-bounce nulls and building/tree obstructions against 3D LiDAR + EM predictions, and shipped an MIT-licensed open-source tool with automated Python and Node.js test suites.",
      linksMedia: [
        {
          label: "GitHub: satpass-rf-lab",
          url: "https://github.com/JamesFisher24/satpass-rf-lab",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "DIY RF Hardware & Live Reception: Fabricated an RHCP crossed-turnstile antenna and tested V-dipole setups with an RTL-SDR to capture 137 MHz METEOR M2-3/M2-4 LRPT and NOAA APT downlinks — decoding full-color passes including a May 2026 Gulf of Mexico pass from Panama City Beach, FL.",
          "3D Site Obstructions & Fresnel Clearance: Ingests real building footprints and tree canopy from USGS 3DEP LiDAR + FEMA USA Structures or OpenStreetMap 3D, evaluating 360° horizon profiles, line-of-sight blockages, and 0.6× First Fresnel Zone hits, with mask exports for Gpredict, SatDump, and Look4Sat.",
          "IQ Baseband DSP & Doppler Time-Lock: Reads SatDump .ziq (zstd/raw int8/int16/float32) and 2-channel .wav SDR recordings, locks timestamps to UTC via SGP4 carrier Doppler fitting (iq²/iq⁴ recovery), and plots SNR, FSPL-normalized relative gain, residuals, and a 96-bin waterfall.",
          "Analytical EM Antenna Modeling & Auto-Fit: Models radiation lobes and soil ground-bounce nulls across 5 antenna types (Crossed Turnstile with optional λ/4 reflector, 120° V-Dipole, QFH, Horizontal/Vertical Dipoles), auto-fits antenna parameters to measured pass data, and supports A/B pass comparison and 72-hour 3D pass prediction."
        ]
      }
    },
    {
      id: "automated-cistern-gauge",
      title: "Automated Cistern Gauge Reader",
      subtitle: "Freelance End-to-End IoT Product",
      status: "Shipped & Deployed",
      statusType: "completed",
      date: "Freelance",
      coverImage: "assets/images/Cistern Reader Cover.jpg",
      coverFit: "cover",
      coverAlt: "Exterior and cross-section CAD views of the PVC pipe and 3D-printed Raspberry Pi cistern gauge enclosure",
      gallery: [
        {
          src: "assets/images/Cistern Reader Device.png",
          caption: "Self-contained PVC pipe and endcap enclosure with 3D-printed components, designed for cross-country shipping and customer self-install"
        },
        {
          src: "assets/images/Cistern Reader Internals.png",
          caption: "Cross-section CAD showing the Raspberry Pi mounted inside the PVC and 3D-printed housing"
        },
        {
          src: "assets/images/Cistern Reader Example.jpg",
          caption: "Automated gauge photo captured inside the dark cistern"
        }
      ],
      summary:
        "End-to-end freelance Raspberry Pi and Flask IoT camera system built to monitor a client's analog water gauge — managed scope and budget, engineered for reliability, documented for self-setup, and shipped across the country.",
      highlightMetric:
        "Shipped cross-country and deployed remotely by the client with zero on-site debugging.",
      tags: ["Embedded", "CAD", "Software"],
      filterCategories: ["Embedded", "CAD", "Software"],
      problem:
        "Replace manual checks of an analog water-level gauge inside a dark cistern with a remotely monitorable device rugged and clear enough for a client to install across the country without on-site help.",
      whatIBuilt:
        "Managed client requirements and budget from kickoff to delivery: designed a self-contained PVC pipe and endcap enclosure with 3D-printed internal mounts around a Raspberry Pi, camera, and internal lighting, built a Flask web interface with scheduling and Email/SMS alerts (with offline retry), and wrote customer setup documentation.",
      toolsSkills: [
        "Raspberry Pi",
        "Python & Flask",
        "Enclosure CAD",
        "Project Management",
        "Technical Documentation"
      ],
      resultMetrics:
        "Built at home, shipped across the country, and successfully installed remotely by the client — running automated scheduled captures and email/text alerts.",
      linksMedia: [
        {
          label: "GitHub: Cistern-Reader",
          url: "https://github.com/JamesFisher24/Cistern-Reader",
          type: "link"
        }
      ],
      details: {
        designNotes: [
          "Owned client requirements, budgeting, enclosure CAD, software, and post-delivery support.",
          "Designed specifically for remote deployment: rugged PVC pipe and endcap housing with 3D-printed mounts, automatic alert retry across network drops, and step-by-step customer setup documentation.",
          "Web dashboard lets the client view recent gauge photos, check storage, adjust schedules, and manage Email/SMS notifications."
        ]
      }
    },
    {
      id: "competitive-robotics",
      title: "FIRST Robotics — Team Captain & Lead Designer (6 Years)",
      subtitle: "2 Years FLL & 4 Years FTC (Team 19168)",
      status: "98th Percentile Worldwide",
      statusType: "highlight",
      date: "6 Years Total",
      coverImage: "assets/images/FTC 4-Season Showcase.jpg",
      coverFit: "cover",
      coverAlt: "4-season evolution of FTC Team 19168 robots from 2021-22 through 2024-25",
      gallery: [
        {
          src: "assets/images/FTC 2024-25 CAD.png",
          caption: "2024–25 full Onshape CAD assembly — first season after leading the team's move from Inventor to Onshape"
        },
        {
          src: "assets/images/FTC 2024-25 Field.jpg",
          caption: "2024–25 competition robot on the field with vertical linear slides and 5-servo multi-axis claw"
        },
        {
          src: "assets/images/FTC 2023-24 CenterStage CAD.jpg",
          caption: "2023–24 Autodesk Inventor CAD render"
        },
        {
          src: "assets/images/FTC 2022-23 PowerPlay.jpg",
          caption: "2022–23 State-qualifying robot on the field"
        },
        {
          src: "assets/images/FTC 2021-22 Freight Frenzy.jpg",
          caption: "2021–22 Rookie Year State-qualifying robot"
        },
        {
          src: "assets/images/FTC Team 19168.jpg",
          caption: "Team 19168 at competition with coach Dr. William de Ojeda"
        }
      ],
      summary:
        "Co-founded FTC Team 19168 after two years of FLL and led mechanical design across four consecutive State-qualifying seasons — spearheading a CAD migration from Inventor to Onshape, a 5-servo multi-axis claw, and a PID-controlled robot pullup lift.",
      highlightMetric:
        "4× Illinois State qualifier (incl. State Rookie of the Year) · 98th percentile globally · Pickup 10s → 6s · 100% PID lift.",
      tags: ["Robotics", "CAD"],
      filterCategories: ["Robotics", "CAD"],
      problem:
        "Co-found and lead a competitive FIRST Tech Challenge team across four seasons, designing fast, reliable robots under strict size and match-cycle limits.",
      whatIBuilt:
        "Directed full-robot mechanical design using Autodesk Inventor (3 seasons) before leading the team's migration to Onshape in 2024–25 for faster parallel collaboration. Engineered a 5-servo multi-axis claw intake and a force-analyzed, PID-controlled robot pullup lift.",
      toolsSkills: [
        "Onshape & Inventor",
        "FEA",
        "PID Control",
        "3D Printing & CNC",
        "Team Leadership"
      ],
      resultMetrics:
        "Qualified for the State Championship all 4 FTC seasons, won State Rookie of the Year, and finished in the 98th percentile worldwide. The claw redesign cut pickup time from 10s to 6s (+30 est. pts/match) and the PID lift hit a 100% success rate.",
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
        designNotes: [
          "Co-founded FTC Team 19168 with two teammates after two years of FLL, qualifying for State every year including Rookie Year and scoring in the 98th percentile worldwide.",
          "Led the transition from Autodesk Inventor to Onshape in 2024–25 and trained teammates, unlocking real-time collaborative CAD and faster build iteration.",
          "Redesigned the intake from a rubber wheel to a 5-servo multi-axis claw, cutting average pickup time from 10s to 6s (+30 estimated points per match).",
          "Used FEA and force-moment analysis to optimize a PID-controlled robot pullup lift that achieved a 100% success rate in the final season."
        ]
      }
    },
    {
      id: "basswood-warren-truss-bridge",
      title: "ENGR-2300 Statics — Basswood Warren Truss Bridge",
      subtitle: "Structural Design, Testing & Failure Analysis",
      status: "1st Place / 19 Teams",
      statusType: "highlight",
      date: "Fall 2026",
      coverImage: "assets/images/Statics Bridge.jpg",
      coverFit: "cover",
      coverAlt: "Completed 28.6 g basswood Warren truss bridge prior to load testing",
      gallery: [
        {
          src: "assets/images/Statics Bridge.jpg",
          caption: "Completed 28.6 g Warren truss bridge prior to structural load testing"
        },
        {
          src: "assets/images/Statics Bridge Drawing.png",
          caption: "Isometric engineering drawing of the Warren truss bridge"
        }
      ],
      summary:
        "Designed and built a 28.6 g basswood Warren truss bridge with torsion-braced legs, winning 1st place out of 19 teams by more than 70% over 2nd-place efficiency.",
      highlightMetric:
        "1st of 19 teams · 1,230.7 load/mass efficiency (2nd place: 717.9) · Held 77.6 lb at 28.6 g.",
      tags: ["CAD", "Fabrication"],
      filterCategories: ["CAD", "Fabrication"],
      problem:
        "Design, build, and test the highest strength-to-weight basswood bridge within strict span and clearance constraints.",
      whatIBuilt:
        "Modeled and fabricated a 28.6 g Warren truss bridge over a 1:1 drawing jig, adding leg cross-bracing specifically to prevent torsional failure modes seen in prior competitions.",
      toolsSkills: [
        "Statics & Truss Analysis",
        "Technical Drawings",
        "Precision Fabrication",
        "Structural Testing"
      ],
      resultMetrics:
        "1st Place out of 19 teams with a structural efficiency of 1,230.7 (2nd place: 717.9), sustaining 77.6 lb (35.2 kg) at 28.6 g bridge mass.",
      linksMedia: [
        {
          label: "Statics Bridge Report (PDF)",
          url: "assets/docs/Statics Bridge Report.pdf",
          type: "link"
        }
      ],
      details: {
        metricsTable: [
          { metric: "Final Ranking", result: "1st Place", context: "Out of 19 engineering teams" },
          { metric: "Bridge Mass", result: "28.6 g", context: "2nd lightest overall" },
          { metric: "Max Load Held", result: "77.6 lb (35.2 kg)", context: "Full structural load test" },
          { metric: "Structural Efficiency", result: "1,230.7", context: "Load / mass ratio (2nd place: 717.9)" }
        ],
        designNotes: [
          "Added cross-members in the bridge legs after design review to prevent torsional buckling.",
          "Post-test failure analysis showed the roadbed cross-members gave way at the load point while the main truss remained intact — pointing directly to the next iteration fix."
        ]
      }
    },
    {
      id: "engr-1520-sumo-bot",
      title: "ENGR-1520 — 1st Place Autonomous Sumo Bot",
      subtitle: "Mechanical Prototyping & Autonomous Control",
      status: "1st Place",
      statusType: "highlight",
      date: "Spring 2026",
      coverImage: "assets/images/First Place Sumo Bot.jpg",
      coverFit: "cover",
      coverAlt: "1st place autonomous sumo robot with bent steel wedge plow and 3D-printed ultrasonic scanner turret",
      gallery: [
        {
          src: "assets/images/First Place Sumo Bot.jpg",
          caption: "1st-place sumo robot with shop-bent steel wedge and 3D-printed ultrasonic scanner turret (prior to adding the high-grip electrical-tape tire wrap)"
        }
      ],
      summary:
        "Built and programmed an autonomous sumo robot featuring a shop-bent steel wedge, a 3D-printed sweeping ultrasonic turret, and sticky electrical-tape tire wraps that eliminated wheel slip.",
      highlightMetric:
        "1st Place · High-grip tire wrap gave so much traction that the drive motors stalled before the wheels slipped.",
      tags: ["Robotics", "Embedded", "Fabrication"],
      filterCategories: ["Robotics", "Embedded", "Fabrication"],
      problem:
        "Build and program an autonomous sumo robot that maximizes pushing traction, gets underneath opponents, and stays inside the ring.",
      whatIBuilt:
        "Rolled electrical tape sticky-side-out around the wheels for maximum arena grip, bent a low-clearance steel wedge plow in the shop, 3D-printed a servo-sweeping ultrasonic sensor turret, and wrote autonomous opponent-tracking and edge-avoidance code in Arduino/C++.",
      toolsSkills: [
        "Sheet-Metal Fabrication",
        "3D Printing",
        "Arduino / C++",
        "Autonomous Control"
      ],
      resultMetrics:
        "Won 1st Place in the ENGR-1520 sumo competition; tire modification eliminated wheel slip completely.",
      linksMedia: [],
      details: {
        designNotes: [
          "Traction Advantage: Rolled electrical tape into a sticky tube wrapped around the rubber wheels so the motors would stall before losing grip.",
          "Mechanical & Sensing: Combined a shop-bent low-clearance steel wedge plow with a 3D-printed servo-mounted ultrasonic scanner and autonomous Arduino/C++ control."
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
      lead: "Machining, metalworking, welding & additive manufacturing",
      groups: [
        {
          label: "Machining & Metal",
          chips: [
            "CNC Machining",
            "CNC & Manual Lathe",
            "MIG & TIG Welding",
            "Plasma Cutting",
            "Metal Casting",
            "Sheet-Metal Fabrication",
            "Tube Notching & Jigging"
          ]
        },
        {
          label: "Additive & Shop",
          chips: [
            "3D Printing (FDM)",
            "Rapid Prototyping",
            "Woodworking",
            "Fixture & Jig Design"
          ]
        }
      ]
    },
    {
      category: "CAD, Analysis & Simulation",
      lead: "Parametric modeling, engineering drawings & simulation",
      groups: [
        {
          label: "CAD & Mechanical Design",
          chips: [
            "Onshape",
            "Autodesk Inventor",
            "Technical Drawings",
            "Mechanism Design"
          ]
        },
        {
          label: "Analysis & Simulation",
          chips: [
            "MATLAB / Simulink",
            "Minitab",
            "Finite Element Analysis (FEA)",
            "Statics & Structural Analysis",
            "Flow-Rate Simulation",
            "RF / EM Modeling",
            "Data Analysis & Curve Fitting"
          ]
        }
      ]
    },
    {
      category: "Embedded, Controls & Robotics",
      lead: "PCB design, microcontrollers, kinematics & autonomy",
      groups: [
        {
          label: "Hardware & Electronics",
          chips: [
            "PCB Design & Soldering",
            "Raspberry Pi",
            "ESP32",
            "Arduino",
            "Sensor Integration",
            "Electrical Panel Wiring",
            "SDR & VHF Antennas"
          ]
        },
        {
          label: "Controls & Autonomy",
          chips: [
            "MicroPython",
            "ArduPilot & MAVLink",
            "PID Control",
            "Inverse Kinematics",
            "Computer Vision (AprilTag)"
          ]
        }
      ]
    },
    {
      category: "Software, Cloud & Leadership",
      lead: "Diagnostics tooling, cloud infrastructure & team execution",
      groups: [
        {
          label: "Software & Cloud",
          chips: [
            "Python",
            "C++",
            "Flask",
            "Three.js / WebGL",
            "Docker",
            "AWS",
            "Infrastructure as Code (IaC)",
            "CI/CD Pipelines",
            "Git",
            "AI-Assisted Development"
          ]
        },
        {
          label: "Leadership & Delivery",
          chips: [
            "Team Leadership",
            "Project Management",
            "Technical Documentation",
            "Client Communication"
          ]
        }
      ]
    }
  ]
};
