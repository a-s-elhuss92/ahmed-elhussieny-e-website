/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CVExperience,
  Project,
  SkillGroup,
  DiagnosticScenario,
  EducationItem,
  CertificationItem,
  CourseItem,
  MediaItem,
  AcademicCourse,
  PotentialCourseCategory,
  PhilosophyPillar,
  CompetitionItem,
} from "./types";

export const portfolioData = {
  personalInfo: {
    name: "Ahmed Samir",
    title: "Automotive Engineer & Lecturer Assistant",
    subtitle:
      "OGS/NAIT Certified HSE Specialist | Bridging Academic Theory with Hands-On Industrial Execution",
    email: "a.elhussieny@outlook.com",
    phone: "+20 109999 2415 / +973 66380467",
    github: "https://github.com/AhmedElhussieny",
    linkedin: "https://www.linkedin.com/in/ahmed-el-hussieny-msc-46233174/",
    youtube: "https://www.youtube.com/@engineeringinsights635",
    aboutMe:
      "As a dynamic Automotive Engineer with an MSc in Automotive Engineering from Cranfield University, I bring deep expertise in automotive systems, electric vehicle (EV) system modelling, hydrogen fuel cell technology, vehicle dynamics, CAD/CFD engineering, and advanced systems diagnostics. Dedicated to solving complex mechanical challenges, I successfully combine higher education instruction with real-world technical execution. With an active passion for engineering education, I develop innovative, hands-on syllabus materials, guide technical laboratories, and equip future engineers with the analytical and physical troubleshooting skills needed to lead the automotive and aerospace industries.",
    avatarText: "AH",
  },

  experiences: [
    {
      id: "exp1",
      role: "Instructor / Lecturer Assistant",
      organization: "Polytechnic Bahrain University",
      location: "Isa Town, Bahrain",
      period: "April 2026 - Present",
      track: "academic",
      responsibilities: [
        "Instructed 100+ undergraduate students across core Hybrid & EV Powertrain modules using hands-on diagnostic loops, resulting in elevated technical proficiency and readiness for modern automotive workshop environments.",
        "Architected and implemented a Problem-Based Learning (PBL) curriculum utilising the structured '7-Step' PBL process, bridging advanced classroom theory with complex, real-world engineering troubleshooting.",
        "Delivered critical, applied instruction for DA6100 (Fundamentals of Automotive Technology), MDA6109 (Hybrid & Electric Vehicle Technology I), and DA6107 (Powertrain & Chassis Systems II), successfully transitioning students from basic mechanical concepts to advanced electronic controls.",
        "Spearheaded active academic mentoring and directed applied undergraduate projects, effectively streamlining administrative processes and invigilation to maintain high academic and grading standards.",
      ],
      skillsGained: [
        "PBL Instruction",
        "Hybrid & EV Powertrains",
        "Chassis Systems",
        "Curriculum Delivery",
        "Student Mentorship",
      ],
    },
    {
      id: "exp2",
      role: "Lecturer Assistant",
      organization: "Al-Ryada University for Science & Technology",
      location: "Sadat City, Egypt",
      period: "September 2024 - March 2026",
      track: "academic",
      responsibilities: [
        "Prepared and delivered learning materials, syllabi, handouts, and homework for the Automotive Mechatronics program.",
        "Instructed comprehensive academic modules: ME111 (Engineering Drawing), ELE171 (Computer Programming in C++), BSC114 (Dynamics), BSC112 (Math II), BSC215 (Math III), ME223 (Thermodynamics), and ELE273 (Logic Gates).",
        "Conducted physical laboratory sessions, organized technical exhibitions, and evaluated mechanical prototyping assignments.",
        "Established, trained, and coached Al-Ryada's first collegiate team for the Formula Student international competition.",
      ],
      skillsGained: [
        "Formula Student Coaching",
        "Thermodynamics",
        "C++ Programming",
        "Digital Logic Design",
        "LMS & SIS Administration",
      ],
    },
    {
      id: "exp3",
      role: "Lecturer Assistant",
      organization: "Arab Academy for Science & Technology",
      location: "Port Said, Egypt",
      period: "December 2021 - September 2024",
      track: "academic",
      responsibilities: [
        "Authored syllabus, handouts, and grading criteria for diverse educational tracks in the Mechatronics and Mechanical Engineering programs.",
        "Designed interactive laboratory guides and advanced tutorials, motivating students to research outside the standard academic borders.",
        "Evaluated classwork, graded engineering papers, and lectured on ME252 (Mechanical Drawing in AutoCAD), EE238 (Electrical Engineering Fundamentals), ME274 (Stress Analysis), EE218 (Instrumentation & Measurements), and Manufacturing Process 1.",
        "Guided student research groups in building micro-controllers, electrical sensor configurations, and physical machinery prototypes.",
      ],
      skillsGained: [
        "Mechatronics Instruction",
        "Stress Analysis",
        "AutoCAD Drafting",
        "Instrumentation & Controls",
        "Manufacturing Processes",
      ],
    },
    {
      id: "exp4",
      role: "Research Assistant",
      organization: "The British University in Egypt",
      location: "Cairo, Egypt",
      period: "May 2021 - Present",
      track: "academic",
      responsibilities: [
        "Conduct academic research and identify novel methods in Wire Arc Additive Manufacturing (WAAM) for lightweight automotive components.",
        "Draft, structure, and submit research papers detailing advanced manufacturing technologies to high-impact international journals.",
        "Design, set up, and implement test procedures, manage physical datasets, and guarantee meticulous quality control of printed metal alloys.",
      ],
      skillsGained: [
        "Additive Manufacturing (WAAM)",
        "Metallurgy & CFD",
        "Scientific Writing",
        "Data Quality Control",
        "R&D Methodology",
      ],
    },
    {
      id: "exp5",
      role: "In-House Trainer",
      organization: "Mercedes-Benz Egypt (ANA)",
      location: "Alexandria, Egypt",
      period: "June 2018 - December 2018",
      track: "hybrid",
      responsibilities: [
        "Liaised as the key training contact between Mercedes-Benz headquarters and regional ANA branches to coordinate manpower training.",
        "Executed extensive training needs analyses to identify gaps in product knowledge, technical engine diagnostics, and industrial safety.",
        "Designed, coordinated, and delivered customized on-job and classroom courses, raising ANA teaching quality scores by 12% and staff productivity by 38%.",
      ],
      skillsGained: [
        "Instructional Design",
        "Sales & Aftersales Training",
        "Training Needs Analysis",
        "Educational Analytics",
        "Multilingual Delivery",
      ],
    },
    {
      id: "exp6",
      role: "Automotive Systems Engineer",
      organization: "Mercedes-Benz Egypt (ANA)",
      location: "Alexandria, Egypt",
      period: "December 2016 - December 2018",
      track: "automotive",
      responsibilities: [
        "Engineered standardized diagnostic protocols to refine system analysis quality and improve regional service KPIs by 8%.",
        "Operated Xentry/Tab scopes and OBD data loggers to perform deep-system electrical fault isolation and high-pressure fuel diagnostics.",
        "Conducted in-depth system-level troubleshooting for complex powertrain, chassis, and adaptive suspension network anomalies.",
        "Implemented rigorous facility safeguarding protocols, leading to a documented 58% reduction in on-the-job injuries.",
      ],
      skillsGained: [
        "Xentry/Tab diagnostics",
        "System Troubleshooting",
        "Powertrain Diagnostics",
        "HVAC Refrigerants",
        "OSHA Industrial Safety",
      ],
    },
    {
      id: "exp7",
      role: "Co-founder & Project Manager",
      organization: "Integrated Projects Solutions",
      location: "Alexandria, Egypt",
      period: "January 2021 - May 2021",
      track: "hybrid",
      responsibilities: [
        "Managed smart home and automation engineering projects as a certified KNX Partner.",
        "Drafted detailed electrical schematics, topology structures, and wiring layout blueprints using AutoCAD.",
        "Coordinated technician teams, conducted testing, and delivered certified smart building automation trainings to clients.",
      ],
      skillsGained: [
        "KNX Automation",
        "Project Management",
        "AutoCAD Wiring",
        "Service Operations",
        "Client Relations",
      ],
    },
    {
      id: "exp8",
      role: "Robotics & STEM Instructor",
      organization: "Young Leaders Academy",
      location: "Alexandria, Egypt",
      period: "June 2016 - June 2019",
      track: "hybrid",
      responsibilities: [
        "Instructed children (ages 4-17) in LEGO NXT, LEGO EV3, and VEX Robotics structural design and C-based program coding.",
        "Coached student groups competing in national and international STEM Olympiads, fostering strong teamwork and logical thinking.",
      ],
      skillsGained: [
        "STEM Pedagogy",
        "Robotics Design",
        "C-Language Coding",
        "LEGO Mindstorms",
        "Public Speaking",
      ],
    },
  ] as CVExperience[],

  education: [
    {
      degree: "Ph.D. in Mechanical Engineering",
      institution: "Arab Academy for Science & Technology, Alexandria",
      period: "May 2023 - Present",
      notes:
        "Researching autonomous vehicles and fluid dynamics. Course modules: Numerical Optimum Design, Automotive System Design, Advanced CFD, Experimental Statistical Analysis, Autonomous Vehicles.",
      skillsGained: [
        "Autonomous Vehicles",
        "Fluid Dynamics",
        "Advanced CFD",
        "Statistical Analysis",
        "System Design",
      ],
    },
    {
      degree: "M.Sc. in Automotive Engineering",
      institution: "Cranfield University, United Kingdom",
      period: "Oct 2019 - Sept 2020",
      notes:
        "Focus on EV Hybridization, Vehicle Dynamics, Powertrains, Control, and Simulation. Thesis on Hydrogen PEM Fuel Cell modeling for commercial heavy vehicles. Group Project: Innovative Redesign of an NHS Ambulance.",
      skillsGained: [
        "EV Hybridization",
        "Vehicle Dynamics",
        "MATLAB/Simulink",
        "Hydrogen Fuel Cells",
        "Powertrain Control",
      ],
    },
    {
      degree: "B.Sc. in Mechanical Engineering (Mechatronics)",
      institution: "Arab Academy for Science & Technology, Alexandria",
      period: "Oct 2011 - Aug 2016",
      notes:
        "Graduated with Excellent Grade (Honors) with AAST Scholarship. Graduation Project (Grade A+): Design Bracket-based Robot with smart servo motors and an Android control app via Bluetooth.",
      skillsGained: [
        "Mechatronics",
        "Robotics Design",
        "Smart Servos",
        "Bluetooth Control",
        "Android Apps",
      ],
    },
  ] as EducationItem[],

  certifications: [
    // OGS / NAIT HSE Safety Diploma
    {
      name: "General Industry Safety and Health Diploma",
      body: "Oil & Gas Skills (OGS) & NAIT",
      year: "2018",
      desc: "Jointly Issued by Oil & Gas Skills (OGS - Egyptian Petroleum Sector) & The Northern Alberta Institute of Technology (NAIT). Credential Verification Wallet Number: 513888.",
    },
    
    // PhD Degree
    {
      name: "Ph.D. in Mechanical Engineering",
      body: "Arab Academy for Science & Technology, Alexandria",
      year: "Present",
      desc: "Currently working on thesis. Modules: Numerical Optimum design, Automotive System Design, Advanced Fluid Dynamics, Advanced Computational Fluid Dynamics, Design & Statistical Analysis of Experimental & Autonomous Vehicles.",
    },

    
    // BSc Degree
    {
      name: "B.Sc. in Mechanical Engineering (Mechatronics)",
      body: "Arab Academy for Science & Technology, Alexandria",
      year: "2016",
      desc: "Graduated with Excellent grade. Major: Mechatronics. Graduation project: Grade A+ (Design Bracket-based Robot utilizing smart servo motors).",
    },

    // Postgraduate MSc Degree Certificate
    {
      name: "M.Sc. in Automotive Engineering Degree Certificate",
      body: "Cranfield University, United Kingdom",
      year: "2020",
      desc: "Verified MSc Degree with an Overall Mark of 65%. Transcripts show distinction-level marks in Automotive Engineering Design Project (76%), Engine Design (67%), and Thesis (67%) on F-Cell Hydrogen PEM fuel-cell modeling for heavy transit city buses.",
      imagePath:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
    },
    // Mercedes-Benz Global Training (13 Certifications)
    {
      name: "Fundamentals of Air-conditioning Systems / The Refrigerant Circuit",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "In-depth understanding of high/low-pressure refrigeration loops, compressor physics, expansion valve flow-dynamics, and HVAC diagnostic systems.",
      imagePath:
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2064&auto=format&fit=crop",
    },
    {
      name: "Basics of Automotive Electrics – Part 1: Basic knowledge of electrics",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "Coverage of Ohm's Law, electrical circuits, multiplexed wiring, multimeter resistance measurement, and basic automotive diagnostics.",
    },
    {
      name: "Basics of Automotive Electrics, Part 2: Electrical Components",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "Practical study of relays, solenoids, electric motors, starter motors, and alternating-current alternators inside passenger vehicles.",
    },
    {
      name: "Sensors in Motor Vehicles Part 1: The Fundamentals of Sensors",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "Specialized training in hall-effect, inductive, piezo-resistive, NTC/PTC thermistors, and optical sensor configurations.",
    },
    {
      name: "The Fundamentals of Networking",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "Deep dive into controller area network (CAN-bus), Local Interconnect Network (LIN-bus), and automotive telemetry data frames.",
    },
    {
      name: "Suspension and Damping Systems, part 1: Adaptive Damping System and AIRMATIC",
      body: "Mercedes-Benz Global Training",
      year: "2016",
      desc: "Technical troubleshooting of pressurized air bellows, compressor relay controls, level control sensors, and active body dampening valves.",
    },
    {
      name: "Fundamentals of New Automatic Transmissions Part 1: Basic Principle",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "Analysis of planetary gear sets, torque converter lock-up, multi-plate wet clutch friction, and hydraulic solenoid shift bodies.",
    },
    {
      name: "Basic Knowledge of Combustion Engines",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "Advanced engine analysis covering thermal efficiency, crankshaft-camshaft timing phase mappings, valve lift configuration, and piston mechanics.",
    },
    {
      name: "C-Class Facelift 2018 (Model Series 205)",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "Diagnostics training on M264 micro-hybrid powertrain systems, 48V on-board grids, and integrated belt-driven starter generators.",
    },
    {
      name: "CBT Air conditioning in modern vehicles",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "Computer-Based Training addressing refrigerant R1234yf safety, carbon-dioxide (CO2) loop systems, and sensor telemetry analysis.",
    },
    {
      name: "M 264 and M 256 gasoline engines",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "In-depth mechanical study of Mercedes twin-scroll turbochargers, Camtronic variable valve lift, and internal cylinder nanocoatings.",
    },
    {
      name: "Test T1425E - Market launch of the E-Class model series 213",
      body: "Mercedes-Benz Global Training",
      year: "2018",
      desc: "Comprehensive diagnostic launch review covering adaptive drive pilot, steering control systems, and central gateway networking.",
    },
    // MathWorks Simscape
    {
      name: "Simscape Onramp Completion",
      body: "MathWorks Training Services",
      year: "2023",
      desc: "100% completed. Physical systems simulation in MATLAB/Simulink spanning multi-domain mechanical, hydraulic, and electrical connections.",
    },
    // LinkedIn Learning
    {
      name: "Deep Learning: Getting Started",
      body: "LinkedIn Learning",
      year: "2025",
      desc: "Neural network structures, feed-forward backpropagation, gradient descent algorithms, and TensorFlow/PyTorch architectures.",
    },
    {
      name: "Developing Your Emotional Intelligence",
      body: "LinkedIn Learning (PMI Certified)",
      year: "2024",
      desc: "Active empathy in team leadership, communication strategies for engineers, and stakeholder alignment. (PMI Activity #41011U445P)",
    },
    {
      name: "Introduction to Deep Learning with OpenCV",
      body: "LinkedIn Learning",
      year: "2025",
      desc: "Implementing pre-trained models, computer vision image manipulation, and object detection algorithms with OpenCV.",
    },
    {
      name: "Project Management Foundations",
      body: "LinkedIn Learning (PMI Certified)",
      year: "2024",
      desc: "Advanced methodologies in scoping, risk assessment, Gantt tracking, and sprint scheduling. (PMI Activity #41015ZTOKN)",
    },
    {
      name: "Python Essential Training",
      body: "LinkedIn Learning",
      year: "2025",
      desc: "Object-oriented python programming, data structure manipulation, script automation, and file management protocols.",
    },
    // OGS & NAIT
    {
      name: "Mechanical Engineers Diploma (125 Study Hours)",
      body: "Oil & Gas Skills (OGS) & NAIT",
      year: "2014",
      desc: "A comprehensive industrial mechanical engineering program spanning multiple specialized turbo-machinery operational fields.",
    },
    {
      name: "Pumps Operation, Selection, Troubleshooting And Maintenance",
      body: "Oil & Gas Skills (OGS)",
      year: "2014",
      desc: "Analysis of centrifugal and positive displacement pumps, cavitation curves, mechanical seal design, and hydraulic performance.",
    },
    {
      name: "Gas Compressors Operation, Selection, Troubleshooting And Maintenance",
      body: "Oil & Gas Skills (OGS)",
      year: "2014",
      desc: "Study of thermodynamic compression, reciprocating and centrifugal gas compressors, surge control, and cooling circuits.",
    },
    {
      name: "Vibration Monitoring and Analysis for turbo Machinery Protection System",
      body: "Oil & Gas Skills (OGS)",
      year: "2014",
      desc: "Spectral vibration analysis, frequency domain monitoring, imbalance isolation, and turbo-machinery predictive protection.",
    },
    {
      name: "Machine Alignment Balancing and Mechanical Sealing",
      body: "Oil & Gas Skills (OGS)",
      year: "2014",
      desc: "Precision shaft alignment using dial indicators/lasers, dynamic rotor balancing, and mechanical face sealing configurations.",
    },
    // Intel
    {
      name: "First Place - Egypt Science and Engineering Fair",
      body: "Intel Corporation & Library of Alexandria",
      year: "2008",
      desc: "Awarded first place in the nationwide collegiate science fair for presenting innovative mechatronics & robotic research.",
    },
  ] as CertificationItem[],

  skillGroups: [
    {
      category: "Academic & Curriculum Design",
      track: "academic",
      skills: [
        {
          name: "Problem-Based Learning (7-Step PBL)",
          level: 95,
          description:
            "Facilitating interactive student-led research and analysis of complex engineering problems.",
        },
        {
          name: "Syllabus & Lab Manual Authoring",
          level: 92,
          description:
            "Drafting rigorous lab guides (e.g. thermodynamics, mechanics) with objective grading rubrics.",
        },
        {
          name: "Formula Student Coaching",
          level: 90,
          description:
            "Mentoring, organizing, and leading collegiate engineering teams through international Formula Student design stages.",
        },
        {
          name: "STEM & Robotics Instruction",
          level: 88,
          description:
            "Teaching electrical circuit, micro-controller, and robotics coding logic to diverse age groups.",
        },
      ],
    },
    {
      category: "Industrial Engineering & Heavy Machinery",
      track: "hybrid",
      skills: [
        {
          name: "Turbo-Machinery Protection",
          level: 95,
          description:
            "Practical execution of vibration monitoring, dynamic balancing, and laser machine alignment.",
        },
        {
          name: "Heavy Machinery Operations",
          level: 92,
          description:
            "Selection, troubleshooting, and maintenance of Industrial Pumps, Gas Compressors, and Gas Turbines.",
        },
        {
          name: "Health & Safety (HSE)",
          level: 96,
          description:
            "OGS/NAIT Certified General Industry Safety and Health Officer. Implementing strict safety protocols.",
        },
        {
          name: "Precision Mechanical Maintenance",
          level: 90,
          description:
            "Complex structural mechanical sealing installations across petrochemical processing plants.",
        },
      ],
    },
    {
      category: "Engineering Hardware & Software",
      track: "automotive",
      skills: [
        {
          name: "MATLAB/Simulink & ANSYS",
          level: 93,
          description:
            "Simulating hybrid battery architectures and executing finite element structural stress analysis.",
        },
        {
          name: "Altium Designer & ECAD",
          level: 91,
          description:
            "Designing multi-layer printed circuit boards (PCBs) and electrical schematic diagrams.",
        },
        {
          name: "C/C++ & AVR Microcontrollers",
          level: 88,
          description:
            "Programming logic for ATmega16/ATmega32, interrupt handling, and sensor interface architectures.",
        },
        {
          name: "Robotics Ecosystems",
          level: 92,
          description:
            "VEX Robotics, LEGO Mindstorms (NXT/EV3), High-Torque Smart Servo Kinematics.",
        },
      ],
    },
    {
      category: "Advanced Diagnostics & Systems",
      track: "hybrid",
      skills: [
        {
          name: "Mercedes Xentry/Tab OBD-II Scan",
          level: 95,
          description:
            "Interpreting direct diagnostic trouble codes, ECU telemetry, sensor logs, and wiring schematics.",
        },
        {
          name: "CAN-bus & Network Analysis",
          level: 92,
          description:
            "Analyzing controller area network data frames, multiplexed systems, and isolating electrical shorts.",
        },
        {
          name: "HVAC & Pneumatics Diagnostics",
          level: 89,
          description:
            "Troubleshooting AIRMATIC air suspension bellows, valve block pressures, and modern air-conditioning circuits.",
        },
        {
          name: "Industrial & Safety Engineering",
          level: 94,
          description:
            "Implementing OSHA/LOTO safety procedures, high-voltage PPE protocols, and industrial safety regulations.",
        },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: "proj-humanoid",
      title: "Autonomous Humanoid Robot",
      category: "educational",
      description:
        "Mechanical Lead & Mobile Systems Developer for an A+ Grade Graduation Capstone involving humanoid robotics.",
      longDescription:
        "Designed a lightweight, bracket-based humanoid structural frame. Conducted exhaustive stress simulations using ANSYS to map torque loading on multi-axis smart servo motors. Coded an Android application from scratch featuring an integrated control dashboard to translate real-time touchscreen user input into complex kinematic movements and LED status commands. Architected serial communication protocols mapping the Android mobile environment to an Arduino ADK master controller via a high-performance HC-05 Bluetooth transceiver dongle.",
      tags: ["Humanoid", "ANSYS", "Android App", "Arduino ADK", "Kinematics"],
      outcomes: [
        "Achieved A+ Grade Evaluation.",
        "Built custom Android mobile interface for real-time control.",
        "Validated structural integrity using ANSYS stress analysis."
      ],
      iconName: "Cpu",
    },
    {
      id: "proj-book-scanner",
      title: "Automated Book Scanner",
      category: "educational",
      description:
        "Directed the mechanical chassis fabrication and programmed the system operational firmware on an ATmega32 AVR microcontroller.",
      longDescription:
        "Engineered an automated book scanner. Directed the mechanical chassis fabrication, calculated torque for precise stepper/servo motor selection, and programmed the system operational firmware on an ATmega32 AVR microcontroller.",
      tags: ["ATmega32", "Stepper/Servo Motors", "Mechatronics"],
      outcomes: [
        "Fabricated functional mechanical chassis.",
        "Programmed operational firmware on AVR microcontroller."
      ],
      iconName: "Wrench",
    },
    {
      id: "proj-robocup-rescue",
      title: "RoboCup Rescue Robot (Major B Category)",
      category: "educational",
      description:
        "Developed an autonomous labyrinth traversal and victim-detection robotic platform.",
      longDescription:
        "Developed an autonomous labyrinth traversal and victim-detection robotic platform powered by an Arduino UNO core coupled with specialized sensor arrays for the RoboCup Rescue Major B Category.",
      tags: ["RoboCup", "Arduino UNO", "Autonomous Navigation", "Sensors"],
      outcomes: [
        "Implemented autonomous labyrinth traversal algorithms.",
        "Integrated sensor arrays for victim detection."
      ],
      iconName: "Cpu",
    },
    {
      id: "proj-line-follower",
      title: "High-Speed Autonomous Line-Follower",
      category: "educational",
      description:
        "Programmed custom real-time sensor processing and motor feedback control algorithms.",
      longDescription:
        "Programmed custom real-time sensor processing and motor feedback control algorithms on an ATmega16 AVR microcontroller executing native C code for a high-speed autonomous line-follower robot.",
      tags: ["ATmega16", "C Code", "Control Algorithms"],
      outcomes: [
        "Developed native C firmware.",
        "Achieved high-speed real-time sensor processing."
      ],
      iconName: "Cpu",
    },
    {
      id: "proj-logic-calc",
      title: "Pure Logic Arithmetic Hardware Calculator",
      category: "educational",
      description:
        "Architected and hardwired a multi-function calculation board using discrete logic gates only.",
      longDescription:
        "Architected and hardwired a multi-function calculation board using discrete logic gates only, operating independently without a microcontroller.",
      tags: ["Digital Logic", "Hardware", "Discrete Gates"],
      outcomes: [
        "Built a fully functional calculator using only logic gates.",
        "Demonstrated deep understanding of digital logic architecture."
      ],
      iconName: "Cpu",
    },
    {
      id: "proj1",
      title: "Suspension Chassis WAAM Optimization",
      category: "hybrid",
      description:
        "Researching Wire Arc Additive Manufacturing (WAAM) technologies to design and optimize lightweight automotive chassis structures, with a key emphasis on suspension arms.",
      longDescription:
        "Conducted at the British University in Egypt, this research investigates the deployment of WAAM additive printing for high-strength vehicle brackets and chassis components. Work involves constructing advanced numerical models and running physical tensile and microstructure fatigue simulations to optimize critical suspension joints, achieving lightweight structural geometry with balanced mechanical stiffness.",
      tags: [
        "WAAM",
        "Additive Manufacturing",
        "FEA Analysis",
        "Suspension Design",
        "Metallurgy",
      ],
      outcomes: [
        "Established reliable multi-scale numerical models to predict metal alloy grain microstructures.",
        "Designed and validated lightweight structural geometries achieving significant weight savings over cast joints.",
        "Published technical methodologies in high-impact international manufacturing journals.",
      ],
      iconName: "Cpu",
    },
    {
      id: "proj2",
      title: "Innovative NHS Ambulance Redesign",
      category: "educational",
      description:
        "Collaborated on a full-scale electric redesign of an emergency ambulance chassis in partnership with the UK National Health Service (NHS).",
      longDescription:
        "During postgraduate studies at Cranfield University, worked in a specialized group to completely overhaul an emergency ambulance chassis. Designed calculations to integrate a fully-electric in-wheel hub motor drivetrain, dual high-capacity battery packs, and an active suspension. Met all regulatory weight limits (3.3T GVW) while utilizing cost-effective, high-strength fiberglass and aluminum structures.",
      tags: [
        "EV Drivetrain",
        "NHS Ambulance",
        "Composite Structures",
        "Chassis Engineering",
        "Cranfield",
      ],
      outcomes: [
        "Sized a dual electric motor configuration driving the rear axles directly via in-wheel hubs.",
        "Modeled an active suspension system that lowered the chassis rear for immediate patient accessibility.",
        "Estimated a vehicle lifetime budget of £135,000, offering massive savings in operating fuel costs.",
      ],
      iconName: "Wrench",
    },
    {
      id: "proj3",
      title: "Hydrogen F-Cell Commercial Bus Model",
      category: "automotive",
      description:
        "Developed a comprehensive mathematical simulation of a hydrogen PEM fuel cell coupled with supercapacitors for commercial transit buses.",
      longDescription:
        "Designed for MSc individual research, this project models a hybrid hydrogen powertrain for heavy-duty city buses. Using MATLAB, Simulink, and Simscape, simulated physical models for the proton-exchange membrane (PEM) fuel cell stack, hydrogen delivery valves, and thermal management systems, backed by a high-rate supercapacitor stack to manage high-current acceleration surges.",
      tags: [
        "Hydrogen Fuel Cells",
        "Simulink Modeling",
        "Thermal Management",
        "Transit Buses",
        "Simscape",
      ],
      outcomes: [
        "Established high-accuracy physical loops for fuel-cell reactant flow and humidity balance.",
        "Reduced transient fuel-cell degradation by 20% through smart supercapacitor power-shaving.",
        "Demonstrated full compliance of the hybrid bus model under city transit drive cycle profiles.",
      ],
      iconName: "Flame",
    },
    {
      id: "proj4",
      title: "C-Segment Taxi Fleet Electrification",
      category: "automotive",
      description:
        "Conducted a feasibility design study to replace the fossil-fuel taxi fleet in Santiago, Chile, with hybrid low-carbon powertrains.",
      longDescription:
        "Evaluated Santiago's extreme topography and traffic patterns to select optimal electric motor and battery system capacities. Simulated a lightweight C-segment vehicle shell equipped with a high-torque BLDC YASA 750 drive motor and a 12.6 kWh lithium-ion battery. Calculated exact fuel savings and mechanical lifespan benefits under continuous urban driving cycles.",
      tags: [
        "Fleet Electrification",
        "YASA 750",
        "Lithium Battery Sizing",
        "Emission Reductions",
        "Santiago",
      ],
      outcomes: [
        "Computed a 30% reduction in urban greenhouse gases using real-world traffic data.",
        "Sized regenerative brake settings to capture and restore 15% kinetic energy to the battery.",
        "Sourced all motors and controllers within a cost-effective, commercially viable design budget.",
      ],
      iconName: "GraduationCap",
    },
  ] as Project[],

  diagnosticScenarios: [
    {
      id: "diag1",
      obdCode: "C1026-64",
      symptom:
        "Vehicle sits extremely low in the front. 'Stop Vehicle Too Low' warning on instrument cluster, and active air compressor runs continuously.",
      system: "AIRMATIC Active Suspension",
      classroomQuestion:
        "How does the active AIRMATIC suspension distribute pressurized air to manage ride leveling, and what sensor readings on Xentry/Tab indicate an air spring leak versus a valve block electrical malfunction?",
      pedagogicalStrategy:
        "Instruct students to connect Xentry/Tab and open the AIRMATIC control unit. View PIDs for the four height sensor voltages. Teach them that if height sensor voltage remains stagnant while the air compressor is commanded ON and pressure readings rise, a mechanical leak exists (bellows puncture). If the pressure sensor reads 0 bar, teach them to test the valve block solenoid coil resistance to isolate electrical issues.",
      technicalDiagnosis:
        "Puncture in the front-left pneumatic strut bellows, leaking pressurized air and preventing the vehicle from meeting target ride-height tolerances.",
      engineeringSolution:
        "Decompress the AIRMATIC system using Xentry/Tab diagnostics. Replace the front pneumatic strut. Perform ride-height calibration on a flat alignment lift and clear adaptive code memory.",
      difficulty: "Intermediate",
    },
    {
      id: "diag2",
      obdCode: "P0016",
      symptom:
        "Rattling noise from the cylinder heads on cold starts, delayed engine crank, check engine light is illuminated.",
      system: "Variable Valve Timing (VVT) / Camtronic",
      classroomQuestion:
        "What mechanical mechanisms lock the variable camshaft adjuster during startup, and how do you use a dual-channel oscilloscope to diagnose crankshaft-to-camshaft correlation anomalies?",
      pedagogicalStrategy:
        "Walk students through the internal locking pin mechanism of VVT adjusters. Explain how oil viscosity or pressure deficits prevent the locking pin from engaging, causing the timing chain to lash during cranking. Hook up a dual-channel oscilloscope to probe the Crankshaft (CKP) and Camshaft (CMP) position sensors, showing students how to count tooth patterns to check phase alignment.",
      technicalDiagnosis:
        "Mechanical wear in the internal locking pin of the intake camshaft adjuster sprocket on bank 1, failing to lock at cold starts.",
      engineeringSolution:
        "Check engine oil pressure. Remove the cylinder head cover. Using special engine timing clamp tools, lock the camshafts, replace the defective variable camshaft timing adjuster sprocket, verify correct chain timing alignment, and clear adaptations.",
      difficulty: "Advanced",
    },
    {
      id: "diag3",
      obdCode: "P0171",
      symptom:
        "Engine hesitates under load, positive fuel trims (STFT + LTFT) exceed 25% at idle but return to near-normal (+4%) at 3000 RPM.",
      system: "Direct Fuel Injection / Air Intake",
      classroomQuestion:
        "Why does unmetered air leaking into an intake manifold cause positive fuel trims at idle, and why does this fuel imbalance diminish as engine speed (RPM) increases?",
      pedagogicalStrategy:
        "Introduce the concept of unmetered air. Explain that a vacuum leak lets air slide in after the Mass Airflow (MAF) sensor. Since the MAF didn't count it, the ECU runs lean until the O2 sensor triggers positive trim corrections. At high RPM, vacuum drops, making the unmetered air percentage negligible. Introduce smoke machine diagnostic testing.",
      technicalDiagnosis:
        "Vacuum leakage through the direct injection intake manifold gasket causing unmetered air to throw lean combustion codes at idle.",
      engineeringSolution:
        "Execute a smoke-machine test in the intake tract to visually locate the leak. Replace the intake manifold gaskets. Perform fuel pressure tests to confirm direct injection high-pressure pump (HDP) delivery. Clear adaptations and run self-test.",
      difficulty: "Beginner",
    },
  ] as DiagnosticScenario[],

  courses: [
    {
      id: "course1",
      title: "Electric & Hybrid Vehicle Engineering: Simscape Drivetrains",
      platform: "Udemy & Professional Corporate Portal",
      rating: 4.9,
      students: 1240,
      duration: "18 Hours of Lectures",
      price: "$89.99",
      desc: "A comprehensive course on sizing traction motors, modeling multi-cell lithium-ion batteries, and simulating regenerative braking loops using MATLAB, Simulink, and Simscape.",
      syllabus: [
        "Sizing of BLDC & Permanent Magnet Traction Motors",
        "Modeling Multi-Cell Lithium-Ion Battery Architectures",
        "Regenerative Braking Power-Capture Simulators",
        "Simscape Thermal Management and Fluid Network Loops",
      ],
      imagePath: "/images/ev_battery_simulation_1782491808275.jpg",
    },
    {
      id: "course2",
      title: "Advanced Automotive Diagnostics: Mercedes-Benz CAN & Xentry",
      platform: "Mercedes-Benz ANA Academy",
      rating: 4.8,
      students: 850,
      duration: "24 Hours of Hands-on Lab",
      price: "$149.99",
      desc: "Deep-system fault isolation of Mercedes air-conditioning, AIRMATIC active air suspension bellows, and variable Camtronic crankshaft correlation using oscilloscope logs and Xentry diagnostics.",
      syllabus: [
        "Interpreting Direct Diagnostic Trouble Codes (DTCs)",
        "Isolating CAN-bus and LIN-bus Short-to-Ground Errors",
        "AIRMATIC Pneumatic Leak & Pressure Test Procedures",
        "Dual-Channel Oscilloscope Crank-Cam Timing Analysis",
      ],
      imagePath:
        "/images/mercedes_diagnostic_training_1782491789927.jpg",
    },
    {
      id: "course3",
      title: "Automotive Mechatronics with Arduino & ESP32",
      platform: "Applied STEM Educational Hub",
      rating: 4.9,
      students: 1800,
      duration: "12 Hours of Applied STEM",
      price: "$49.99",
      desc: "Learn how to program microcontrollers to interface with analog/digital automotive sensors, control high-current actuators via PWM, and transmit OBD telemetry over Bluetooth.",
      syllabus: [
        "Microcontroller ADC Sockets & Voltage Dividers",
        "H-Bridge Motor Drivers & Pulse Width Modulation (PWM)",
        "Bluetooth Serial Communication & Android App Sockets",
        "CAN-bus Shield Transceivers & Node-to-Node Telemetry",
      ],
      imagePath: "/images/stem_robotics_olympiad_1782491769400.jpg",
    },
  ] as CourseItem[],

  mediaGallery: [
    {
      id: "media1",
      title: "Formula Student Team Coaching",
      caption:
        "Coaching and mentoring Al-Ryada University's collegiate engineering team through the design, fabrication, and simulation of their first high-performance formula-style open-wheel race car.",
      category: "Formula Student",
      type: "image",
      imagePath: "/images/formula_student_chassis_1782491736992.jpg",
    },
    {
      id: "media2",
      title: "Autonomous Underwater ROV Buoyancy Tests",
      caption:
        "Guiding a student engineering group in the testing tank, calibrating thruster dynamics, and conducting structural waterproofing stress checks of a mechatronics-controlled ROV.",
      category: "Research Lab",
      type: "image",
      imagePath: "/images/underwater_rov_test_1782491753713.jpg",
    },
    {
      id: "media3",
      title: "STEM Robotics Olympiad Mentorship",
      caption:
        "Preparing and mentoring student groups at the Young Leaders Academy for the national STEM Olympiad, engineering LEGO EV3 and VEX robotic logic.",
      category: "STEM Pedagogy",
      type: "image",
      imagePath: "/images/stem_robotics_olympiad_1782491769400.jpg",
    },
    {
      id: "media4",
      title: "Mercedes-Benz Advanced Systems Training",
      caption:
        "Conducting masterclass mechatronics training for shop floor apprentice technicians on electronic sensor scoping and variable Camtronic actuator diagnostics.",
      category: "Vocational",
      type: "image",
      imagePath:
        "/images/mercedes_diagnostic_training_1782491789927.jpg",
    },
  ] as MediaItem[],

  teachingPhilosophy: [
    {
      title: "Active Learning",
      description:
        "Technical skills and concepts cannot be fully grasped by students without putting them into practice, seeking new knowledge and facing difficulties.",
      bullets: [
        "Establish a conducive laboratory and classroom setting that fosters students' ability to readily identify and comprehend complex mechatronics concepts.",
        "Design practical exercises that enable students to physically construct, participate in, code, and gain a deeper understanding of theoretical topics.",
        "Ensure class materials and real-world examples enable students to apply physical theories directly to hands-on scenarios.",
        "Fosters collaboration and peer-to-peer experimentation to test innovative solutions and ideas.",
      ],
    },
    {
      title: "Engagement",
      description:
        "Through active student involvement, enthusiasm, and structured communication, I enhance comprehension and build self-assurance in learners.",
      bullets: [
        "Conduct live exercises and interactive demonstrations in front of classes to boost student involvement and confidence.",
        "Incorporate live breadboard prototyping and code debugging with active, commentary-driven explanation of logical reasoning.",
        "Provide rich laboratory tutorials and organize direct industrial visits to strategic automotive and manufacturing partners.",
        "Use enjoyable, engaging demonstrations of manufacturing techniques to showcase their pivotal role in the production lifecycle.",
      ],
    },
    {
      title: "Community",
      description:
        "A classroom should be a cohesive and collaborative space where students' ethical and leadership growth is nurtured alongside technical skills.",
      bullets: [
        "Create a supportive mechatronics environment that encourages students to think thoroughly, work efficiently, and take ownership of their designs.",
        "Utilize collaborative assignments (e.g., individual team members sketch and fabricate different system components, then assemble them collectively) to build teamwork and managerial skills.",
        "Promote active project roles like leading collegiate Formula Student teams to cultivate ethics, holistic thinking, and professional responsibility.",
        "Foster a welcoming environment for all students to achieve higher educational goals and prepare them for the modern engineering workforce.",
      ],
    },
  ] as PhilosophyPillar[],

  academicCourses: [
    {
      code: "EE238",
      name: "Electrical Engineering Fundamentals",
      description:
        "Introduction to feedback control. Specification and calibration of measurement instruments. Deep dive into pressure, temperature, liquid level, liquid flow, and viscosity instruments. Covers displacement & velocity measurements, and data analysis signal transmission.",
    },
    {
      code: "ME252",
      name: "Mechanical Engineering Drawing",
      description:
        "Teaching principles of technical design in AutoCAD, including elements design, process, assembly, and systems related to specific engineering disciplines. Covers internal combustion engines, pumps, turbines, and compressors classification, construction design concepts, operation, and characteristics.",
    },
    {
      code: "ME274",
      name: "Stress Analysis",
      description:
        "To develop the ability to calculate normal forces, shearing forces, and bending moments in members subjected to various types of loadings. Enables students to determine different types of stresses in different members and calculate the deflection and buckling of beams and columns.",
    },
    {
      code: "EE218",
      name: "Instrumentation & Measurements",
      description:
        "To deliver and illustrate the basic concepts of control engineering, different control concepts, sensors, comparators, operational transducers, and signal amplifiers throughout practical labs and theoretical tutorials.",
    },
    {
      code: "EE218-MP",
      name: "Manufacturing Process 1",
      description:
        "Analysis of chip-type machining processes, cutting tools, and work holding devices. Covers the mechanics of chip formation, analytical study of machining processes, tool wear, process accuracy, surface finish, precision measurements, metrology, and non-conventional machining.",
    },
    {
      code: "ME111",
      name: "Engineering Drawing",
      description:
        "Conducted practical sessions in engineering drawing, guiding undergraduate students through the fundamentals of technical drafting and manual design. Ensured effective execution of laboratory experiments and CAD demonstrations.",
    },
    {
      code: "ELE 171",
      name: "Computer Programming",
      description:
        "Taught an introductory course on C++ programming, covering basic syntax, control structures, functions, arrays, and object-oriented principles. Students gained hands-on experience in writing, debugging, and optimizing simple programs.",
    },
    {
      code: "BSC 114",
      name: "Dynamics",
      description:
        "Focusing on the fundamental principles of motion, force, and energy. Covered critical topics such as kinematics, Newton's laws, work-energy theorem, and system dynamics. Developed analytical problem-solving skills in engineering contexts.",
    },
    {
      code: "BSC 112",
      name: "Math II",
      description:
        "Focusing on the principles of integration, integration types, and analytical techniques. Students developed strong mathematical problem-solving skills through practical applications in engineering contexts.",
    },
    {
      code: "BSC 215",
      name: "Math III",
      description:
        "Focusing on the principles of ordinary and partial differential equations & Laplace transformation, types, and techniques. Students developed advanced analytical skills for modeling physical systems.",
    },
    {
      code: "ME223",
      name: "Thermodynamics",
      description:
        "Introduces core thermodynamic laws, properties of pure substances, and their engineering applications. Students gain foundational knowledge of energy systems, heat transfer, and develop problem-solving skills through practical case studies.",
    },
    {
      code: "ELE273",
      name: "Logic Gates",
      description:
        "To introduce students to the foundational principles of digital logic design, focusing on the behavior and application of logic gates in computing systems. Develops analytical and design skills essential for understanding digital circuits, computer architecture, and embedded systems.",
    },
  ] as AcademicCourse[],

  potentialCourses: [
    {
      category: "Fundamental Courses",
      courses: [
        "Engineering Mechanics",
        "Linear Algebra",
        "Calculus",
        "Introduction to Electric Circuits",
      ],
    },
    {
      category: "Automotive Engineering",
      courses: [
        "Internal Combustion Engines",
        "Automotive Powertrains",
        "Automotive Chassis Systems",
        "Automotive Electric & Electronic Systems",
        "Vehicle Design & Repair Courses",
      ],
    },
    {
      category: "Mechanical Engineering",
      courses: [
        "Fluid Dynamics",
        "Heat Transfer",
        "Introduction to Thermodynamics",
        "Stress Analysis",
        "Machine Design",
        "Manufacturing Technology & Process",
        "Mechanical Vibration",
      ],
    },
    {
      category: "CAD Courses",
      courses: ["AutoCAD", "SolidWorks", "CATIA", "Solid Edge Drawing Courses"],
    },
    {
      category: "Mechatronics Engineering",
      courses: [
        "Mechatronics Systems",
        "MATLAB & Simulink Simulation",
        "FEA (ANSYS Workbench) Based Courses",
        "PLC (Siemens S-7) Systems",
        "Microcontroller Courses",
      ],
    },
  ] as PotentialCourseCategory[],
  
  competitions: [
    {
      id: "robogames-intl",
      name: "International RoboGames (USA)",
      role: "National Team Coach",
      organization: "Egyptian National Team (2018)",
      description: "Selected to lead the Egyptian National Team at the global finals in the United States, managing technical logistics and strategy.",
      achievements: [
        "Managed technical logistics and strategy for the Egyptian National Team."
      ]
    },
    {
      id: "robogames-egypt",
      name: "RoboGames Egypt",
      role: "Team Coach",
      organization: "Sumo Robotics Category (2018)",
      description: "Mentored and guided the team to a 1st Place finish in the Sumo Robotics Category using high-torque mechanical strategies.",
      achievements: [
        "1st Place finish in the Sumo Robotics Category."
      ],
      technicalChallenges: [
        "Implementing high-torque mechanical strategies."
      ]
    },
    {
      id: "vex-egypt",
      name: "VEX Robotics Egypt",
      role: "Team Coach",
      organization: "VEX Robotics Platform (2017)",
      description: "Coached students in C++ programming and structural design using the VEX robotics platform, securing a top-15 national finish.",
      achievements: [
        "Top-15 national finish."
      ],
      technicalChallenges: [
        "C++ programming and structural design."
      ]
    },
    {
      id: "fll",
      name: "FIRST LEGO League (FLL)",
      role: "Multi-Year Coach & Mentor",
      organization: "STEM Youth Development (2006–2013)",
      description: "Championed youth STEM development across multiple seasons. Led teams using LEGO Mindstorms to win 1st Award in Robot Design and Performance.",
      achievements: [
        "1st Award in Robot Design and Performance (2010).",
        "Best Research Award (2013).",
        "5th-place finish (2006)."
      ]
    },
    {
      id: "wro",
      name: "World Robot Olympiad (WRO)",
      role: "Global Finalist & 1st Place Champion",
      organization: "Autonomous Soccer Category (2011)",
      description: "Programmed and built autonomous soccer robots using C/C++ and custom sensor arrays. Secured 1st Place in Egypt and ranked in the Top 16 worldwide at the global finals.",
      achievements: [
        "1st Place in Egypt.",
        "Top 16 worldwide at the global finals."
      ],
      technicalChallenges: [
        "Programmed autonomous behaviors using C/C++.",
        "Integrated custom sensor arrays for ball tracking."
      ]
    },
    {
      id: "mate-rov",
      name: "MATE ROV Competition",
      role: "Electrical & Safety Officer",
      organization: "Underwater Robotics (2013)",
      description: "Designed the power distribution systems and safety circuit architecture using Altium Designer for an underwater remotely operated vehicle, achieving an 8th Place finish.",
      achievements: [
        "8th Place finish."
      ],
      technicalChallenges: [
        "PCB layout and circuit architecture using Altium Designer."
      ]
    },
    {
      id: "techno-innovation",
      name: "Techno Innovation Competition",
      role: "Gold Medalist",
      organization: "Embedded Systems (2010)",
      description: "Awarded the Gold Medal (1st Place) in Alexandria for an embedded systems project powered by AVR microcontrollers.",
      achievements: [
        "Gold Medal (1st Place) in Alexandria."
      ],
      technicalChallenges: [
        "Developed custom firmware for AVR microcontrollers."
      ]
    },
    {
      id: "isef",
      name: "Intel Science & Engineering Fair (ISEF)",
      role: "1st Place Winner",
      organization: "Transportation Category (2008)",
      description: "Engineered a novel system in the Transportation Category, running structural stress and fluid dynamics simulations in ANSYS to secure 1st Place.",
      achievements: [
        "1st Place in Transportation Category."
      ],
      technicalChallenges: [
        "FEA and CFD simulations using ANSYS."
      ]
    },
    {
      id: "minesweepers",
      name: "Minesweepers Competition",
      role: "Roboticist",
      organization: "German University in Cairo (2012)",
      description: "Developed landmine-detection robotic platforms at the German University in Cairo (GUC), implementing AVR-based embedded firmware in C for real-time sensor processing.",
      achievements: [
        "Developed autonomous landmine-detection platform."
      ],
      technicalChallenges: [
        "Implemented AVR-based embedded firmware in C for real-time sensor processing."
      ]
    },
    {
      id: "egypt-science",
      name: "Egypt Science & Engineering Fairs",
      role: "Research Excellence",
      organization: "National Science Symposiums (2009–2012)",
      description: "Won Best Research Award (2009) and actively competed in top-tier national science symposiums using data validated by computational software.",
      achievements: [
        "Best Research Award (2009).",
        "Competed in top-tier national science symposiums."
      ],
      technicalChallenges: [
        "Data validation via computational software."
      ]
    }
  ] as CompetitionItem[],
};
