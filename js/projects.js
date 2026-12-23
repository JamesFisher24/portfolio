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

  aboutStats: [
    {
      value: "6 Years",
      label: "FIRST Robotics",
      detail: "2 yrs FLL #3332 · 4× FTC State (Team 19168)"
    },
    {
      value: "2 Internships",
      label: "Industry Experience",
      detail: "WM International Eng. (ME) & Cleo (Cloud)"
    },
    {
      value: "3.7 GPA",
      label: "Benedictine College",
      detail: "B.S. Mechanical Engineering · Dean's List"
    },
    {
      value: "Summer 2027",
      label: "Internship Focus",
      detail: "Mechanical Design, Robotics, R&D & Automation"
    }
  ],

  roboticsShowcase: {
    id: "first-robotics",
    title: "FIRST Robotics — Team Captain & Lead Designer",
    subtitle: "2 Years FLL (#3332 Olympic Tigers) & 4 Years FTC (Team 19168 — Totus 1 Tuus)",
    status: "98th Percentile Worldwide",
    statusType: "highlight",
    date: "6 Years Total",
    heroImage: "assets/images/FTC 4-Season Showcase.jpg",
    heroAlt: "4-season evolution of FTC Team 19168 robots from 2021–22 through 2024–25",
    summary:
      "Robotics shaped how I engineer: starting in middle school on FLL #3332 (Olympic Tigers), co-founding FTC Team 19168 (Totus 1 Tuus) as a freshman, and growing from mechanic and driver into Senior Team Captain & Lead Designer across four consecutive Illinois State-qualifying seasons.",
    highlightMetric:
      "6 years in FIRST · 4× Illinois State qualifier · State Rookie of the Year · 98th percentile worldwide",
    fllNote:
      "Started with 2 years on FLL Team #3332 (Olympic Tigers) before co-founding FTC Team 19168 in 2021 — then returned to mentor #3332 to 6th at Illinois State and the Best Design award.",
    problem:
      "Co-found and lead a competitive FIRST Tech Challenge team from scratch across four seasons — designing fast, reliable, rules-compliant robots while mentoring younger engineers and connecting students to real-world engineering.",
    whatIBuilt:
      "Co-founded Team 19168 (Totus 1 Tuus) out of FLL #3332 and contributed across every layer of mechanical design, 3D printing, wiring, driving, and team leadership. Progressed from hands-on mechanic and driver to leading the team's 2024–25 CAD migration from Autodesk Inventor to Onshape, engineering a 5-servo multi-axis intake claw, and validating a PI/PID-controlled Level 2 Ascent lift.",
    toolsSkills: [
      "Onshape & Inventor",
      "FEA & Force-Moment Analysis",
      "PI/PID Control",
      "3D Printing & Rapid Prototyping",
      "Odometry & Vision",
      "Team Leadership & Mentoring"
    ],
    resultMetrics:
      "Qualified for the Illinois State Championship all 4 FTC seasons, won State Rookie of the Year (2022) and Batavia Regional Winning Alliance (2023), hit a 99% CAD-to-robot match and 98th percentile worldwide finish (2025), and mentored FLL #3332 plus summer internships at WM International Engineering.",
    linksMedia: [
      {
        label: "2025 State Portfolio (PDF)",
        url: "assets/docs/Portfolio 2025.pptx.pdf",
        type: "link"
      },
      {
        label: "2024 State Portfolio (PDF)",
        url: "assets/docs/Portfolio 2024 FINAL.pdf",
        type: "link"
      },
      {
        label: "2023 State Portfolio (PDF)",
        url: "assets/docs/FTC_STATE_2023_WILLY.pptx.pdf",
        type: "link"
      },
      {
        label: "2022 State Portfolio (PDF)",
        url: "assets/docs/FINAL_FTC_STATE(revised).pptx.pdf",
        type: "link"
      }
    ],
    gallery: [
      {
        src: "assets/images/FTC 4-Season Showcase.jpg",
        caption: "4-season evolution of FTC Team 19168 (Totus 1 Tuus) robots from 2021–22 through 2024–25"
      },
      {
        src: "assets/images/FTC 2024-25 CAD.png",
        caption: "2024–25 Into the Deep full Onshape CAD assembly — 99% match to the built robot"
      },
      {
        src: "assets/images/FTC 2024-25 Field.jpg",
        caption: "2024–25 Into the Deep competition robot on the field with vertical slides and 5-servo multi-axis claw"
      },
      {
        src: "assets/images/FTC 2023-24 CenterStage CAD.jpg",
        caption: "2023–24 CenterStage Autodesk Inventor CAD render (18 lb redesigned robot)"
      },
      {
        src: "assets/images/FTC 2022-23 PowerPlay.jpg",
        caption: "2022–23 PowerPlay State-qualifying robot on the field"
      },
      {
        src: "assets/images/FTC 2021-22 Freight Frenzy.jpg",
        caption: "2021–22 Freight Frenzy rookie-year State-qualifying robot"
      },
      {
        src: "assets/images/FTC Team 19168.jpg",
        caption: "Team 19168 at competition with coach Dr. William de Ojeda"
      }
    ],
    details: {
      designNotes: [
        "6-Year Arc: Spent 2 years in FIRST LEGO League (#3332 Olympic Tigers), co-founded FTC Team 19168 (Totus 1 Tuus) in freshman year, and grew from Mechanic & Driver into Senior Team Captain & Lead Designer.",
        "4× Illinois State Qualifier: Reached the State Championship every FTC season — winning State Rookie of the Year (2021–22), Batavia Regional Winning Alliance (2022–23), and finishing in the 98th percentile worldwide (2024–25).",
        "CAD & Analysis Leadership: Transitioned the team from Autodesk Inventor to Onshape in 2024–25 (99% CAD-to-robot match), validated load-bearing assemblies with FEA (5× safety factor in 2023–24) and force-moment analysis (100% Level 2 Ascent rate in 2024–25).",
        "Intake & Controls Progression: Iterated from bucket-and-barrel scoops and geared 180° wrists to a 5-servo multi-axis claw cutting pickup time from 16s to 6s (~+30 est. pts/match), paired with SparkFun OTOS + dead-wheel odometry and 'limp home' Control Hub wiring.",
        "Mentoring & Community Bridge: Coached FLL #3332 (helping guide them to 6th at IL State & Best Design), hosted South Suburban League Meet 2, and helped bridge FTC teammates into engineering internships at WM International Engineering."
      ]
    },
    defaultSeasonId: "ftc-2024-25",
    seasons: [
      {
        id: "ftc-2021-22",
        year: "2021–22",
        game: "Freight Frenzy",
        badge: "Rookie Year · IL State",
        role: "Co-Founder, Mechanic & Driver",
        shortMetric: "State Rookie of the Year · 222-pt Region Record",
        image: "assets/images/FTC 2021-22 Freight Frenzy.jpg",
        imageFit: "cover",
        imageAlt: "FTC Team 19168 2021–22 Freight Frenzy rookie-year State-qualifying robot",
        pdfUrl: "assets/docs/FINAL_FTC_STATE(revised).pptx.pdf",
        pdfLabel: "2022 State Portfolio (PDF)",
        summary:
          "Co-founded Team 19168 (Totus 1 Tuus) out of FLL #3332 and qualified for the Illinois State Championship in our rookie season — earning State Rookie of the Year and a 222-point Region Record.",
        highlights: [
          "Co-founded FTC Team 19168 with teammates coming up from FLL #3332, setting up structured meetings, weekly reviews, and sponsor outreach.",
          "Evolved the intake through 3 iterations: from a two-arm claw to a 3D-printed bucket-and-barrel scoop with freight sensors, LED indicators, and a magnetic tape-measure TSE capper.",
          "Cut autonomous positioning error from ~6 cm to <1 cm with encoder/gyro odometry and added a battery voltage compensator for consistent match runs.",
          "Lifted league match scores from 137 pts (Meet 1) to a 222-pt Region Record (Meet 3) and won Illinois State Rookie of the Year."
        ],
        skills: ["Mechanical Design", "3D Printing", "Odometry", "Driver Controls", "Team Founding"]
      },
      {
        id: "ftc-2022-23",
        year: "2022–23",
        game: "PowerPlay",
        badge: "2nd Season · IL State",
        role: "Mechanic & Driver",
        shortMetric: "Batavia Regional Winning Alliance · #1 in League",
        image: "assets/images/FTC 2022-23 PowerPlay.jpg",
        imageFit: "cover",
        imageAlt: "FTC Team 19168 2022–23 PowerPlay State-qualifying robot on the field",
        pdfUrl: "assets/docs/FTC_STATE_2023_WILLY.pptx.pdf",
        pdfLabel: "2023 State Portfolio (PDF)",
        summary:
          "Executed a two-robot season plan — fielding a learning 'Robot 1' mule early, then deploying an optimized 'Robot 2' to climb from #5 to #1 in league and win the Batavia Regional.",
        highlights: [
          "Ran a two-platform strategy: gathered match data on Robot 1 in Meets 1–2, then deployed Robot 2 to climb from #5 to #1 in league, #2 at Regional Qualifier, and Batavia Regional Winning Alliance.",
          "Built a symmetrical geared claw-wrist-slider (180° rotation) on a 17\"×17\" chassis with a 3D-printed front Vee pole alignment guide (absorbing up to 3\" lateral error) and protective fenders.",
          "Eliminated Control Hub brownouts by logging instantaneous motor current draw and throttling hold power against hard stops.",
          "Hosted South Suburban League Meet 2 and mentored FLL #3332 (Olympic Tigers) to 6th at Illinois State and the Best Design award."
        ],
        skills: ["Iterative Prototyping", "3D Printing", "Mechanism Design", "Power Diagnostics", "FLL Mentoring"]
      },
      {
        id: "ftc-2023-24",
        year: "2023–24",
        game: "CenterStage",
        badge: "3rd Season · IL State",
        role: "Driver, CAD & Hardware",
        shortMetric: "31 lb → 18 lb Redesign · FEA 5× Safety Factor",
        image: "assets/images/FTC 2023-24 CenterStage CAD.jpg",
        imageFit: "cover",
        imageAlt: "FTC Team 19168 2023–24 CenterStage Autodesk Inventor CAD render",
        pdfUrl: "assets/docs/Portfolio 2024 FINAL.pdf",
        pdfLabel: "2024 State Portfolio (PDF)",
        summary:
          "Redesigned the robot from 31 lb down to 18 lb under the 12\" rigging height — combining FEA-validated hanging hardware, independent dual-pixel scoring, and AprilTag branching autonomous.",
        highlights: [
          "Overhauled Robot 1 into an 18 lb Robot 2 (down from 31 lb), packaging under the 12\" clearance bar while integrating scoring and endgame hanging onto a single slider.",
          "Built a single-pixel floor sweeper, rubber-band conveyor, and 3-servo dual-finger wrist arm — chamfering pixel retainers at 30° to drop misplaced pixels from 1-in-8 to zero.",
          "Validated the 3D-printed pull-up A-frame via FEA (5× safety factor against yield) and added a protective power-switch shield after mid-season contact shutoffs.",
          "Integrated wide-angle HSV vision, AprilTag alignment (lifting yellow-pixel auto from 4/5 to 5/5), and alliance-configurable branching auto while bridging students to WMI internships."
        ],
        skills: ["Autodesk Inventor", "FEA", "Vision & AprilTags", "3D Printing", "Industry Outreach"]
      },
      {
        id: "ftc-2024-25",
        year: "2024–25",
        game: "Into the Deep",
        badge: "Senior Capstone · 98th %ile",
        role: "Team Captain, Lead Designer, CAD & Driver",
        shortMetric: "98th Percentile Worldwide · Inventor → Onshape",
        image: "assets/images/FTC 2024-25 Field.jpg",
        imageFit: "cover",
        imageAlt: "FTC Team 19168 2024–25 Into the Deep competition robot on the field",
        cadImage: "assets/images/FTC 2024-25 CAD.png",
        cadAlt: "2024–25 full Onshape CAD assembly — 99% match to the built robot",
        pdfUrl: "assets/docs/Portfolio 2025.pptx.pdf",
        pdfLabel: "2025 State Portfolio (PDF)",
        summary:
          "Senior capstone season leading a 4th consecutive Illinois State qualification and 98th percentile global finish — migrating the team from Inventor to Onshape and achieving a 99% CAD-to-robot match.",
        highlights: [
          "Spearheaded the team's CAD migration from Autodesk Inventor to Onshape and trained incoming rookies, unlocking parallel cloud collaboration and a 99% CAD-to-robot match.",
          "Replaced the boot-wheel intake with a 5-servo multi-axis claw (16\" reach, 160° yaw) and driver macros — cutting average pickup time from 16s (Meet 3) to 6s (State) for ~+30 est. pts/match.",
          "Used cost-benefit and force-moment analysis to build a dedicated PI/PID-controlled Level 2 Ascent lift, reaching a 100% hang rate in ~5s with a pivoting extension adding 3\" of bar clearance.",
          "Paired SparkFun OTOS + dead-wheel odometry with 'limp home' Control Hub wiring so core drive, vertical slide, and claw servos keep scoring if the Expansion Hub disconnects."
        ],
        skills: ["Onshape CAD", "Force-Moment Analysis", "PI/PID Control", "OTOS Odometry", "Team Leadership"]
      }
    ]
  },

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
      tier: "spotlight",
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
      tier: "major",
      featured: false,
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
      id: "satpass-rf-lab",
      title: "SatPass RF Lab — VHF Weather Satellite Ground Station & 3D RF Analyzer",
      subtitle: "Custom-Built 3D RF Analyzer, DIY RHCP Turnstile Antenna & SDR Decoding",
      status: "Open Source",
      statusType: "completed",
      date: "2026",
      tier: "major",
      featured: false,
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
      id: "fsae-chassis",
      title: "Benedictine College Formula SAE — Chassis Team",
      subtitle: "Tubular Steel Spaceframe Design & Fabrication",
      status: "2025–26 Season",
      statusType: "completed",
      date: "2025 – 2026",
      tier: "major",
      featured: false,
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
      id: "automated-cistern-gauge",
      title: "Automated Cistern Gauge Reader",
      subtitle: "Freelance End-to-End IoT Product",
      status: "Shipped & Deployed",
      statusType: "completed",
      date: "Freelance",
      tier: "major",
      featured: false,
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
      id: "basswood-warren-truss-bridge",
      title: "ENGR-2300 Statics — Basswood Warren Truss Bridge",
      subtitle: "Structural Design, Testing & Failure Analysis",
      status: "1st Place / 19 Teams",
      statusType: "highlight",
      date: "Fall 2026",
      tier: "compact",
      featured: false,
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
      tier: "compact",
      featured: false,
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
