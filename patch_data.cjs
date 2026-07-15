const fs = require('fs');
let content = fs.readFileSync('src/data.ts', 'utf8');

const newCompetitions = `
  competitions: [
    {
      id: "lego",
      name: "LEGO Robotics Competition",
      role: "Team Coach & Mentor",
      organization: "STEM Academy",
      description: "Mentored students in designing, building, and programming LEGO Mindstorms EV3 robots to complete complex missions on a thematic playing field.",
      achievements: [
        "Achieved top 3 ranking in regional design evaluation.",
        "Developed custom autonomous navigation logic using ultrasonic and color sensors."
      ],
      technicalChallenges: [
        "Sensor calibration in variable lighting conditions.",
        "Optimizing gear ratios for precise maneuvering."
      ],
      feedback: "Excellent demonstration of engineering principles and teamwork under time constraints."
    },
    {
      id: "vex",
      name: "VEX Robotics Competition",
      role: "Lead Technical Advisor",
      organization: "Youth Engineering Initiative",
      description: "Guided a high school team in the VEX Robotics Competition, focusing on mechanical design, custom chassis fabrication, and driver-controlled strategies.",
      achievements: [
        "Won the Excellence Award at the national level.",
        "Designed an innovative multi-stage lift mechanism."
      ],
      technicalChallenges: [
        "Managing power limits and motor burnouts during intensive matches.",
        "Implementing precise PID control for autonomous routines."
      ],
      feedback: "The team's robot design was highly innovative and robust."
    },
    {
      id: "minesweeper",
      name: "Minesweeper: Towards a Landmine-free World",
      role: "Robotics Engineer",
      organization: "University Robotics Club",
      description: "Participated in an international humanitarian robotics competition to build an autonomous rover capable of detecting simulated surface and buried landmines.",
      achievements: [
        "Successfully mapped and detected 90% of the simulated mines.",
        "Integrated custom electromagnetic induction sensors with a ROS-based navigation stack."
      ],
      technicalChallenges: [
        "Filtering noise from the metal detector array.",
        "Maintaining accurate localization in uneven, GPS-denied terrain."
      ],
      feedback: "A commendable contribution to humanitarian technology applications."
    },
    {
      id: "rov",
      name: "MATE ROV Competition",
      role: "Technical Supervisor",
      organization: "Collegiate Engineering Program",
      description: "Supervised engineering students in the design, construction, and testing of underwater Remotely Operated Vehicles (ROVs) for regional competition.",
      achievements: [
        "Advised on waterproofing electronics and propulsion systems.",
        "Facilitated dynamic testing in aquatic environments.",
        "Enhanced student understanding of fluid dynamics and mechatronics."
      ],
      technicalChallenges: [
        "Ensuring complete water-tightness of custom electronic housings at depth.",
        "Managing buoyancy and center of gravity for stable underwater operation."
      ],
      feedback: "The ROV demonstrated exceptional maneuverability and structural integrity."
    },
    {
      id: "wro-soccer",
      name: "WRO Soccer Category",
      role: "Robotics Coach",
      organization: "National Robotics Team",
      description: "Trained students for the World Robot Olympiad (WRO) Soccer category, building autonomous robots that play soccer using infrared ball tracking and compass sensors.",
      achievements: [
        "Advanced to the international finals.",
        "Engineered an omnidirectional drive system for rapid repositioning."
      ],
      technicalChallenges: [
        "Achieving reliable IR ball detection amidst ambient light interference.",
        "Developing advanced striker and goalie behavioral algorithms."
      ],
      feedback: "Strategic gameplay and rapid mechanical responses were standout features of the team's robots."
    },
    {
      id: "robogames-sumo",
      name: "ROBOGAMES Sumo Category",
      role: "Lead Engineer",
      organization: "Independent Robotics Group",
      description: "Designed and programmed a fully autonomous Mini-Sumo robot aiming to push opponents out of the ring utilizing high-torque motors and fast-response sensors.",
      achievements: [
        "Placed 1st in the regional qualifiers.",
        "Constructed a highly durable, low-profile chassis from machined aluminum."
      ],
      technicalChallenges: [
        "Maximizing traction and pushing power within strict weight limits.",
        "Minimizing sensor reaction time to detect opponent movements instantly."
      ],
      feedback: "An aggressive and mechanically flawless sumo robot design."
    },
    {
      id: "isef",
      name: "ISEF Scientific Competitions",
      role: "Scientific Mentor",
      organization: "Science & Engineering Fair",
      description: "Mentored high school students in conducting rigorous scientific research and engineering projects for the International Science and Engineering Fair.",
      achievements: [
        "Guided projects to win 'Best of Category' awards.",
        "Assisted in developing patentable mechanical and environmental solutions."
      ],
      technicalChallenges: [
        "Ensuring experimental design met stringent international academic standards.",
        "Helping students articulate complex engineering concepts effectively."
      ],
      feedback: "The mentored projects showcased high levels of innovation and scientific rigor."
    }
  ] as CompetitionItem[]`;

content = content.replace(/competitions:\s*\[[\s\S]*?\]\s*as\s*CompetitionItem\[\]/, newCompetitions);

fs.writeFileSync('src/data.ts', content);
