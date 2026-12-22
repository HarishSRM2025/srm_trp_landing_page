import {
  Atom,
  BrainCircuit,
  BriefcaseBusiness,
  Building,
  CircuitBoard,
  Code2,
  Cog,
  Cpu,
  Database,
  Flame,
  Laptop,
  Microscope,
  Zap,
} from 'lucide-react';

export const courses = [
  {
    slug: 'computer-science-and-engineering',
    code: 'CSE',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Computer Science and Engineering',
    title: 'Computer Science and Engineering',
    shortTitle: 'B.E. CSE',
    tone: 'navy',
    icon: Code2,
    summary:
      'Build strong foundations in algorithms, software systems, cloud computing, cybersecurity, and scalable application development.',
    description:
      'The Bachelor of Engineering in Computer Science and Engineering (CSE) prepares students to design, analyze, and engineer modern computing systems. The curriculum combines core computer science theory—such as data structures, algorithms, operating systems, database management, and computer networks—with hands-on lab work in full-stack development, cloud architectures, distributed systems, and cybersecurity. Through coding studios, hackathons, and capstone engineering projects, students graduate ready to solve real-world software and infrastructure challenges.',
    highlights: [
      'Data Structures, Algorithms & Theory of Computation',
      'Operating Systems, Compilers & Computer Networks',
      'Database Systems & Full-Stack Web Engineering',
      'Cloud Computing, DevOps & Cybersecurity Fundamentals',
      'Object-Oriented Design & Software Engineering Practices',
      'Final-Year Capstone Industry Project',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Mathematics, Physics, and Chemistry studied as core subjects under Part-III.',
        'Candidates from the 10+2 Vocational stream in Engineering/Technology are also eligible as per Tamil Nadu norms.',
      ],
      lateral: [
        'Direct entry into the 2nd year (3rd semester) for holders of a Diploma in Engineering/Technology from a recognized State Board of Technical Education.',
        'B.Sc. graduates (10+2+3 stream) with Mathematics as a subject at the degree level are eligible, subject to bridge courses.',
      ],
      international:
        'International applicants must hold an equivalent high school qualification with Mathematics, Physics, and Chemistry, and apply with a valid SII Student ID through the Study in India portal.',
    },
    scope: {
      overview:
        'Computer Science graduates remain among the most sought-after professionals worldwide. From global product companies and fintech firms to AI startups and digital public infrastructure, demand continues to grow for engineers who can architect reliable, secure, and scalable software systems.',
      roles: [
        'Software Development Engineer',
        'Full-Stack / Backend Developer',
        'Cloud & DevOps Engineer',
        'Cybersecurity Analyst',
        'Systems Architect',
        'Site Reliability Engineer (SRE)',
      ],
      sectors: [
        'Global IT & Software Product Firms',
        'FinTech, Banking & Digital Payments',
        'Cloud Infrastructure & SaaS Providers',
        'E-Commerce & Consumer Tech',
        'Telecommunications & Enterprise Consulting',
        'R&D Labs & Technology Startups',
      ],
      higherStudies:
        'Graduates can pursue M.E./M.Tech. in Computer Science, M.S. in Software Engineering or Cybersecurity abroad, MBA in Technology Management, or Ph.D. research in distributed and intelligent systems.',
    },
  },
  {
    slug: 'cse-artificial-intelligence-and-machine-learning',
    code: 'CSE (AI & ML)',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of CSE (Artificial Intelligence & Machine Learning)',
    title: 'CSE (Artificial Intelligence & Machine Learning)',
    shortTitle: 'B.E. CSE (AI & ML)',
    tone: 'crimson',
    icon: BrainCircuit,
    summary:
      'Master intelligent algorithms, deep learning, computer vision, and natural language processing on top of core CSE fundamentals.',
    description:
      'The B.E. in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning pairs a strong computer science foundation with advanced training in intelligent systems. Students explore probability and linear algebra for ML, supervised and unsupervised learning, neural networks, deep learning, natural language processing, and computer vision. Practical lab modules emphasize Python-based ML frameworks, model deployment, ethical AI design, and building production-ready intelligent applications.',
    highlights: [
      'Core Computer Science, Algorithms & Software Systems',
      'Statistical Learning, Linear Algebra & Optimization',
      'Deep Learning, Neural Networks & Generative AI',
      'Natural Language Processing (NLP) & Computer Vision',
      'MLOps, Model Deployment & Scalable AI Pipelines',
      'Responsible AI, Ethics & Applied Capstone Projects',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Must have studied Mathematics, Physics, and Chemistry as core subjects under Part-III.',
        'Vocational stream (10+2) in Engineering/Technology candidates are eligible under state guidelines.',
      ],
      lateral: [
        'Diploma holders in Engineering/Technology from a recognized board are eligible for direct 2nd-year entry.',
        'B.Sc. (10+2+3) graduates with Mathematics as a core subject may apply for lateral entry with applicable bridge courses.',
      ],
      international:
        'International students require a recognized 10+2 equivalent credential with strong Mathematics and Science scores, plus SII portal registration.',
    },
    scope: {
      overview:
        'Artificial intelligence and machine learning are transforming healthcare, mobility, finance, manufacturing, and education. Specialized CSE (AI & ML) graduates are uniquely positioned to build, evaluate, and deploy next-generation intelligent products globally.',
      roles: [
        'Machine Learning Engineer',
        'AI Software Developer',
        'Computer Vision Engineer',
        'NLP / LLM Application Engineer',
        'MLOps Engineer',
        'Research Engineer (Applied AI)',
      ],
      sectors: [
        'AI Research Labs & Product Companies',
        'Autonomous Mobility & Robotics',
        'Healthcare Diagnostics & MedTech',
        'Quantitative Finance & Fraud Detection',
        'Smart Manufacturing & Industrial IoT',
        'Cloud AI Platforms & Analytics Firms',
      ],
      higherStudies:
        'Strong foundation for M.Tech./M.S. in Artificial Intelligence, Machine Learning, Robotics, or Data Science, as well as doctoral research in intelligent computing.',
    },
  },
  {
    slug: 'artificial-intelligence-and-data-science',
    code: 'AI & DS',
    degree: 'B.Tech.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Artificial Intelligence and Data Science',
    title: 'Artificial Intelligence and Data Science',
    shortTitle: 'B.Tech. AI & DS',
    tone: 'green',
    icon: Database,
    summary:
      'Turn massive datasets into actionable decisions using statistical modeling, big data engineering, visualization, and AI.',
    description:
      'The Bachelor of Technology in Artificial Intelligence and Data Science focuses on extracting knowledge and predictive insights from complex, large-scale data. Students build strong mathematical, statistical, and computational skills covering data wrangling, exploratory analytics, big data ecosystems, machine learning, deep learning, and business intelligence visualization. Real-world case studies train learners to design end-to-end data pipelines that empower organizations to make smarter, evidence-driven decisions.',
    highlights: [
      'Applied Statistics, Probability & Predictive Modeling',
      'Data Mining, Warehousing & Big Data Engineering',
      'Machine Learning & Deep Learning Architectures',
      'Data Visualization & Business Intelligence Tools',
      'Python, R, SQL & Distributed Data Frameworks',
      'Domain Analytics across Health, Finance & Smart Cities',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Mathematics, Physics, and Chemistry completed as core subjects under Part-III.',
        'Candidates from approved 10+2 vocational Engineering/Technology groups are also eligible.',
      ],
      lateral: [
        'Diploma holders in Engineering/Technology from a recognized State Board qualify for direct 2nd-year (3rd semester) entry.',
        'B.Sc. degree holders (10+2+3 stream) with Mathematics as a subject are eligible subject to bridge requirements.',
      ],
      international:
        'International applicants should submit equivalent 12-year academic transcripts featuring Mathematics, Physics, and Chemistry via the Study in India portal.',
    },
    scope: {
      overview:
        'Data-driven decision-making is now central to every major industry. Organizations across the globe actively recruit AI & DS graduates to structure raw information, uncover trends, forecast outcomes, and automate intelligent workflows.',
      roles: [
        'Data Scientist',
        'Data Engineer',
        'Business Intelligence (BI) Analyst',
        'AI & Analytics Consultant',
        'Quantitative / Risk Analyst',
        'Big Data Specialist',
      ],
      sectors: [
        'Banking, Insurance & Financial Analytics',
        'E-Commerce, Retail & Supply Chain',
        'Healthcare & Bioinformatics',
        'Consulting & Enterprise Technology',
        'Media, Advertising & Recommendation Systems',
        'Government, Climate & Public Policy Analytics',
      ],
      higherStudies:
        'Opens pathways to M.S. in Data Science, M.Tech. in AI/Analytics, MBA in Business Analytics, and interdisciplinary Ph.D. programs.',
    },
  },
  {
    slug: 'information-technology',
    code: 'IT',
    degree: 'B.Tech.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Information Technology',
    title: 'Information Technology',
    shortTitle: 'B.Tech. IT',
    tone: 'gold',
    icon: Laptop,
    summary:
      'Bridge computing and enterprise needs through web & mobile engineering, networking, databases, and secure cloud systems.',
    description:
      'The B.Tech. in Information Technology equips students to design, integrate, secure, and manage modern digital platforms for businesses and society. While sharing core programming and systems rigor with computing disciplines, the IT curriculum places strong emphasis on web and mobile application engineering, enterprise database management, computer networks, cloud service delivery, human-computer interaction, and information security. Practical labs prepare graduates to deliver dependable, user-centric technology solutions.',
    highlights: [
      'Programming, Data Structures & Object-Oriented Systems',
      'Web Engineering, Mobile Apps & UI/UX Foundations',
      'Database Management & Enterprise Information Systems',
      'Computer Networks, Cloud Platforms & Virtualization',
      'Information Security, Cryptography & Cyber Hygiene',
      'Agile Delivery, Testing & Industry Internships',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Core subjects must include Mathematics, Physics, and Chemistry under Part-III.',
        'Approved 10+2 vocational Engineering/Technology stream candidates are eligible as per norms.',
      ],
      lateral: [
        'Direct admission to 2nd year (3rd semester) for Diploma holders in Engineering/Technology.',
        'B.Sc. (10+2+3) graduates with Mathematics at the degree level may qualify with bridge coursework.',
      ],
      international:
        'Applicants from abroad need an equivalent secondary qualification with Mathematics, Physics, and Chemistry, applying via their SII Student ID.',
    },
    scope: {
      overview:
        'Information Technology underpins digital banking, cloud operations, healthcare portals, logistics networks, and remote collaboration worldwide. B.Tech. IT graduates enjoy broad career versatility across both product engineering and enterprise technology leadership.',
      roles: [
        'Software Engineer / Application Developer',
        'Network & Cloud Administrator',
        'Database Administrator (DBA)',
        'Information Security Engineer',
        'UI/UX & Frontend Specialist',
        'IT Consultant & Systems Analyst',
      ],
      sectors: [
        'IT Services & Global Digital Transformation Firms',
        'Enterprise SaaS & Cloud Service Providers',
        'Telecom & Networking Corporations',
        'Banking, FinTech & E-Commerce Platforms',
        'Healthcare IT & EdTech Companies',
        'Digital Public Infrastructure & Smart Governance',
      ],
      higherStudies:
        'Graduates pursue M.E./M.Tech. in IT, Information Security, or Cloud Computing, M.S. in Information Systems abroad, or MBA programs.',
    },
  },
  {
    slug: 'electronics-and-communication-engineering',
    code: 'ECE',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Electronics and Communication Engineering',
    title: 'Electronics and Communication Engineering',
    shortTitle: 'B.E. ECE',
    tone: 'navy',
    icon: CircuitBoard,
    summary:
      'Design the hardware and connectivity behind 5G networks, embedded systems, IoT devices, and semiconductor chips.',
    description:
      'The B.E. in Electronics and Communication Engineering connects physical electronic hardware with modern digital communication and computing. Students study analog and digital electronics, signal and image processing, microprocessors, microcontrollers, wireless and optical communication, RF engineering, VLSI design, and Internet of Things (IoT) systems. Dedicated electronics and communication laboratories help learners prototype real devices ranging from smart sensors to high-speed communication links.',
    highlights: [
      'Analog & Digital Electronic Circuits and Systems',
      'Signals, Systems & Digital Signal Processing (DSP)',
      'Wireless, Mobile (4G/5G) & Optical Communication',
      'Microprocessors, Microcontrollers & Embedded Systems',
      'VLSI Design, Semiconductor Devices & PCB Prototyping',
      'Internet of Things (IoT) & RF/Antenna Engineering',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Must have studied Mathematics, Physics, and Chemistry under Part-III.',
        'Eligible 10+2 vocational Engineering/Technology stream candidates may also apply.',
      ],
      lateral: [
        'Diploma holders in Engineering/Technology from a recognized State Board qualify for direct 2nd-year entry.',
        'B.Sc. (10+2+3) graduates with Mathematics may apply subject to bridge courses.',
      ],
      international:
        'International applicants must hold an equivalent 10+2 qualification covering Mathematics, Physics, and Chemistry and register on the Study in India portal.',
    },
    scope: {
      overview:
        'Rapid expansion in global semiconductor manufacturing, 5G/6G networks, electric vehicles, consumer electronics, and satellite communications has created strong worldwide demand for ECE engineers who bridge hardware and software.',
      roles: [
        'Embedded Systems Engineer',
        'VLSI Design & Verification Engineer',
        'Telecom / 5G Network Engineer',
        'Signal Processing Engineer',
        'IoT & Firmware Developer',
        'Hardware Validation & Test Engineer',
      ],
      sectors: [
        'Semiconductor & Chip Design Companies',
        'Telecommunications & Wireless Networks',
        'Aerospace, Defence & Space Technology',
        'Automotive Electronics & EV Systems',
        'Consumer Electronics & Medical Devices',
        'Industrial Automation & IT Services',
      ],
      higherStudies:
        'Ideal stepping stone to M.E./M.Tech. in VLSI Design, Embedded Systems, Communication Systems, or Robotics, as well as international M.S. and Ph.D. programs.',
    },
  },
  {
    slug: 'electrical-and-electronics-engineering',
    code: 'EEE',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Electrical and Electronics Engineering',
    title: 'Electrical and Electronics Engineering',
    shortTitle: 'B.E. EEE',
    tone: 'gold',
    icon: Zap,
    summary:
      'Power the clean energy transition through smart grids, electric vehicles, power electronics, and industrial automation.',
    description:
      'The B.E. in Electrical and Electronics Engineering covers the generation, transmission, conversion, and intelligent control of electrical energy alongside modern electronic systems. Coursework spans electric circuit theory, electrical machines, power systems, control engineering, power electronics, renewable energy integration, and industrial automation. Hands-on labs give students experience with converters, drives, PLC systems, smart grid simulations, and electric vehicle powertrains.',
    highlights: [
      'Circuit Analysis, Electrical Machines & Transformers',
      'Power Generation, Transmission & Smart Grids',
      'Power Electronics, Motor Drives & EV Powertrains',
      'Control Systems & Industrial Automation (PLC/SCADA)',
      'Renewable Energy Systems (Solar, Wind & Storage)',
      'Microcontrollers & High-Voltage Safety Practices',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Core subjects must include Mathematics, Physics, and Chemistry under Part-III.',
        'Candidates from recognized 10+2 vocational Engineering/Technology groups are also eligible.',
      ],
      lateral: [
        'Diploma holders in Engineering/Technology may enter directly in the 2nd year (3rd semester).',
        'B.Sc. (10+2+3) graduates with Mathematics are eligible with applicable additional engineering courses.',
      ],
      international:
        'International applicants should possess a recognized high school diploma equivalent to 10+2 with Mathematics, Physics, and Chemistry and apply via the SII portal.',
    },
    scope: {
      overview:
        'With global investments accelerating into renewable energy, battery storage, grid modernization, data center power infrastructure, and electric mobility, EEE graduates hold critical roles across traditional and clean-tech industries alike.',
      roles: [
        'Power Systems Engineer',
        'Electric Vehicle (EV) Powertrain Engineer',
        'Power Electronics Design Engineer',
        'Control & Automation Engineer',
        'Renewable Energy Project Engineer',
        'Electrical Design & Commissioning Engineer',
      ],
      sectors: [
        'Renewable Energy & Utility Providers',
        'Electric Mobility & Automotive OEMs',
        'Power Equipment & Switchgear Manufacturing',
        'Industrial Automation & Robotics',
        'Metro Rail, Aviation & Infrastructure Projects',
        'Data Centers & Energy Consulting',
      ],
      higherStudies:
        'Leads to M.E./M.Tech. in Power Electronics, Power Systems, Control Engineering, or Renewable Energy, as well as global M.S. and management degrees.',
    },
  },
  {
    slug: 'mechanical-engineering',
    code: 'MECH',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Mechanical Engineering',
    title: 'Mechanical Engineering',
    shortTitle: 'B.E. Mechanical',
    tone: 'crimson',
    icon: Cog,
    summary:
      'Innovate across robotics, CAD/CAM design, thermal systems, aerospace, automotive, and advanced manufacturing.',
    description:
      'The B.E. in Mechanical Engineering is one of the broadest and most versatile engineering disciplines, teaching students to conceive, model, analyze, and manufacture physical systems. The program covers engineering mechanics, thermodynamics, fluid mechanics, heat transfer, strength of materials, kinematics, CAD/CAM/CAE simulation, additive manufacturing, and robotics/mechatronics. Modern workshops and simulation labs connect theoretical physics with precision manufacturing and sustainable product design.',
    highlights: [
      'Engineering Mechanics, Materials & Machine Design',
      'Thermodynamics, Heat Transfer & Fluid Mechanics',
      'CAD/CAM, Finite Element Analysis (FEA) & 3D Modeling',
      'Manufacturing Processes, CNC & Additive Manufacturing',
      'Mechatronics, Robotics & Industrial Automation',
      'Thermal Energy, HVAC & Sustainable Product Design',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Mathematics, Physics, and Chemistry studied as core subjects under Part-III.',
        'Approved 10+2 vocational Engineering/Technology stream candidates are eligible.',
      ],
      lateral: [
        'Direct 2nd-year entry for Diploma holders in Engineering/Technology from a recognized State Board.',
        'B.Sc. (10+2+3) graduates with Mathematics may apply subject to bridge courses.',
      ],
      international:
        'International students need an equivalent 12-year school qualification including Mathematics, Physics, and Chemistry, registered through Study in India.',
    },
    scope: {
      overview:
        'Mechanical engineers remain indispensable across global manufacturing, aerospace, automotive, energy, and robotics sectors. Combined with modern simulation tools, automation, and sustainable engineering, the field offers resilient worldwide careers.',
      roles: [
        'Mechanical Design Engineer (CAD/CAE)',
        'Manufacturing & Production Engineer',
        'Thermal / HVAC Systems Engineer',
        'Robotics & Mechatronics Engineer',
        'Quality & Reliability Engineer',
        'Project / Supply Chain Engineer',
      ],
      sectors: [
        'Automotive, EV & Heavy Machinery',
        'Aerospace, Defence & Marine Engineering',
        'Power Generation & Thermal Plants',
        'Precision Manufacturing & Robotics',
        'Energy, Oil & Gas and HVAC Systems',
        'Product Design & Engineering Consulting',
      ],
      higherStudies:
        'Strong base for M.E. Thermal Engineering, CAD/CAM, Robotics, Aerospace Engineering, Industrial Management, or MBA programs.',
    },
  },
  {
    slug: 'civil-engineering',
    code: 'CIVIL',
    degree: 'B.E.',
    level: 'UG',
    levelLabel: 'Undergraduate',
    duration: '4 Years (8 Semesters)',
    department: 'Department of Civil Engineering',
    title: 'Civil Engineering',
    shortTitle: 'B.E. Civil',
    tone: 'green',
    icon: Building,
    summary:
      'Shape sustainable cities through structural design, smart transportation, geotechnical engineering, and green infrastructure.',
    description:
      'The B.E. in Civil Engineering prepares students to plan, design, construct, and maintain the vital infrastructure that sustains modern society—including bridges, highways, buildings, airports, water supply networks, and smart cities. Core topics include structural analysis and design, geotechnical engineering, concrete technology, surveying and GIS, transportation engineering, environmental engineering, and construction project management. Field surveys, materials testing labs, and BIM tools train graduates for safe, resilient, and sustainable development.',
    highlights: [
      'Structural Analysis, RCC & Steel Structure Design',
      'Geotechnical Engineering & Foundation Design',
      'Transportation, Highway & Traffic Engineering',
      'Surveying, Remote Sensing, GIS & BIM Modeling',
      'Environmental Engineering & Water Resources',
      'Construction Planning, Costing & Project Management',
    ],
    eligibility: {
      regular: [
        'Pass in Higher Secondary (10+2) or equivalent examination recognized by Anna University.',
        'Core subjects must include Mathematics, Physics, and Chemistry under Part-III.',
        '10+2 vocational stream (Engineering/Technology) candidates are eligible as per state norms.',
      ],
      lateral: [
        'Diploma holders in Civil/Engineering Technology from a recognized board qualify for direct 2nd-year entry.',
        'B.Sc. (10+2+3) graduates with Mathematics at degree level are eligible with required bridge coursework.',
      ],
      international:
        'International applicants must submit equivalent secondary education credentials with Mathematics, Physics, and Chemistry via the Study in India portal.',
    },
    scope: {
      overview:
        'Global urban expansion, green building standards, climate-resilient infrastructure, and mega transportation corridors drive steady demand for skilled civil engineers across public agencies, consultancies, and international construction firms.',
      roles: [
        'Structural Engineer',
        'Site / Construction Project Engineer',
        'Transportation & Urban Planning Engineer',
        'Geotechnical Engineer',
        'BIM Coordinator & Quantity Surveyor',
        'Environmental & Water Resource Engineer',
      ],
      sectors: [
        'Infrastructure & Mega Construction Firms',
        'Smart City & Urban Development Agencies',
        'Highways, Metro Rail & Airport Authorities',
        'Structural & Engineering Consultancies',
        'Real Estate & Sustainable Green Building',
        'Water Management & Environmental Services',
      ],
      higherStudies:
        'Graduates pursue M.E./M.Tech. in Structural, Geotechnical, Transportation, or Environmental Engineering, Construction Management, or Urban Planning.',
    },
  },
  {
    slug: 'me-vlsi-design',
    code: 'M.E. VLSI',
    degree: 'M.E.',
    level: 'PG',
    levelLabel: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    department: 'Department of Electronics and Communication Engineering',
    title: 'VLSI Design',
    shortTitle: 'M.E. VLSI Design',
    tone: 'navy',
    icon: Cpu,
    summary:
      'Specialize in microchip architecture, CMOS circuit design, SoC verification, FPGA prototyping, and semiconductor workflows.',
    description:
      'The Master of Engineering in VLSI Design is a specialized postgraduate program focused on Very Large Scale Integration and modern semiconductor engineering. Students gain deep expertise in analog and digital CMOS circuit design, System-on-Chip (SoC) architecture, ASIC design flows, hardware description languages (Verilog/SystemVerilog), low-power design methodologies, static timing analysis, and FPGA prototyping. Research-oriented coursework and dissertation projects prepare graduates to contribute directly to cutting-edge chip design teams.',
    highlights: [
      'Digital & Analog CMOS Integrated Circuit Design',
      'Verilog, SystemVerilog & Functional Verification (UVM)',
      'ASIC Physical Design, Floorplanning & Timing Closure',
      'System-on-Chip (SoC) & Low-Power VLSI Architecture',
      'FPGA Prototyping & Hardware-Software Co-Design',
      'Industry-Aligned Research Thesis & Lab Projects',
    ],
    eligibility: {
      regular: [
        'Pass in an appropriate B.E. / B.Tech. or equivalent degree in ECE, EEE, Electronics, Instrumentation, or related disciplines recognized by Anna University.',
        'Minimum qualifying aggregate percentage as specified by TANCA / Anna University norms (typically 50% aggregate, subject to applicable category rules).',
      ],
      international:
        'International applicants must hold a recognized undergraduate engineering degree in Electronics/Electrical or allied fields equivalent to an Indian B.E./B.Tech., and apply via the Study in India portal.',
    },
    scope: {
      overview:
        'The global semiconductor boom—driven by AI accelerators, smartphones, automotive chips, and 5G devices—has created extraordinary demand for postgraduate VLSI specialists across chip design, verification, and silicon validation hubs worldwide.',
      roles: [
        'RTL Design Engineer',
        'Design Verification (DV) Engineer',
        'Physical Design (PD) Engineer',
        'Analog / Mixed-Signal IC Designer',
        'DFT (Design for Testability) Engineer',
        'Silicon Validation & FPGA Engineer',
      ],
      sectors: [
        'Global Semiconductor & Fabless Chip Companies',
        'EDA (Electronic Design Automation) Firms',
        'AI Accelerator & Data Center Hardware Labs',
        'Automotive Chipset & EV Electronics',
        'Telecom Silicon & Consumer Electronics',
        'Aerospace, Defence & Academic R&D',
      ],
      higherStudies:
        'Strong research pathway toward Ph.D. programs in Microelectronics, Nanoelectronics, Photonic ICs, and Neuromorphic Computing.',
    },
  },
  {
    slug: 'me-thermal-engineering',
    code: 'M.E. Thermal',
    degree: 'M.E.',
    level: 'PG',
    levelLabel: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    department: 'Department of Mechanical Engineering',
    title: 'Thermal Engineering',
    shortTitle: 'M.E. Thermal Engineering',
    tone: 'crimson',
    icon: Flame,
    summary:
      'Advance expertise in energy systems, heat transfer, CFD simulation, refrigeration, combustion, and thermal management.',
    description:
      'The Master of Engineering in Thermal Engineering delivers advanced analytical, experimental, and computational training in heat transfer, fluid dynamics, thermodynamics, and energy conversion systems. Students dive deeply into Computational Fluid Dynamics (CFD), advanced power plant cycles, renewable thermal energy, refrigeration and air conditioning, EV battery thermal management, and emission control. The program culminates in a dedicated research thesis addressing real industrial efficiency and sustainability challenges.',
    highlights: [
      'Advanced Thermodynamics, Heat & Mass Transfer',
      'Computational Fluid Dynamics (CFD) & Simulation',
      'Thermal Power Plants & Waste Heat Recovery',
      'Cryogenics, Refrigeration & Advanced HVAC Design',
      'Combustion, Alternative Fuels & Emission Control',
      'Battery & Electronics Thermal Management Thesis',
    ],
    eligibility: {
      regular: [
        'Pass in a relevant B.E. / B.Tech. or equivalent degree in Mechanical, Automobile, Aerospace, Production, or allied engineering branches recognized by Anna University.',
        'Minimum qualifying aggregate percentage in the undergraduate degree as prescribed by TANCA / Anna University norms (typically 50%).',
      ],
      international:
        'International candidates must hold a recognized undergraduate degree in Mechanical or allied engineering disciplines and complete admission through the Study in India portal.',
    },
    scope: {
      overview:
        'As industries pursue net-zero energy efficiency, data center cooling, electric vehicle battery safety, and cleaner propulsion, postgraduate thermal engineers are vital to optimizing next-generation energy and transport systems.',
      roles: [
        'Thermal Analysis & CFD Engineer',
        'EV Battery Thermal Management Engineer',
        'HVAC & Building Energy Specialist',
        'Power Plant & Energy Systems Engineer',
        'Propulsion & Combustion R&D Engineer',
        'Academic Lecturer / Research Associate',
      ],
      sectors: [
        'Energy, Power Plants & Solar Thermal Firms',
        'Automotive, EV & Aerospace Manufacturers',
        'HVAC, Refrigeration & Data Center Cooling',
        'Process Industries, Oil & Gas and Chemicals',
        'Simulation Software & Engineering R&D',
        'Universities & National Research Labs',
      ],
      higherStudies:
        'Direct pathway to a Ph.D. in Thermal Sciences, Fluid Mechanics, Clean Energy, Propulsion, or Sustainable Energy Systems.',
    },
  },
  {
    slug: 'master-of-business-administration',
    code: 'MBA',
    degree: 'MBA',
    level: 'PG',
    levelLabel: 'Postgraduate',
    duration: '2 Years (4 Semesters)',
    department: 'Department of Management Studies',
    title: 'Master of Business Administration',
    shortTitle: 'MBA',
    tone: 'green',
    icon: BriefcaseBusiness,
    summary:
      'Develop strategic leadership, financial acumen, marketing intelligence, analytics, and entrepreneurial readiness.',
    description:
      'The Master of Business Administration (MBA) equips graduates from any discipline with the managerial vision, analytical rigor, and leadership mindset required in today’s fast-moving global economy. Core semesters build fluency across accounting, corporate finance, organizational behavior, marketing management, operations, and business law, followed by specialized electives in areas such as Finance, Marketing, Human Resources, Systems/Analytics, and Operations. Case studies, live industry projects, and internships bridge classroom strategy with boardroom execution.',
    highlights: [
      'Strategic Management, Economics & Business Ethics',
      'Corporate Finance, Accounting & Investment Analysis',
      'Marketing Strategy, Brand Building & Digital Growth',
      'Operations, Supply Chain & Quality Management',
      'Human Resource Management & Organizational Leadership',
      'Business Analytics, Case Studies & Summer Internship',
    ],
    eligibility: {
      regular: [
        'Pass in any recognized Bachelor’s Degree (minimum 3-year duration, 10+2+3 pattern or equivalent) from Anna University or a recognized institution.',
        'Minimum qualifying aggregate marks as prescribed by Anna University / TANCA norms (typically 50% aggregate, subject to applicable regulations).',
      ],
      international:
        'International applicants must hold an equivalent recognized undergraduate degree in any discipline and submit English-medium academic transcripts via the Study in India portal.',
    },
    scope: {
      overview:
        'An MBA accelerates transition into leadership, consulting, product strategy, finance, and entrepreneurship across every sector. Blending management fundamentals with digital fluency prepares graduates for dynamic global markets.',
      roles: [
        'Management / Business Consultant',
        'Financial Analyst / Investment Associate',
        'Marketing & Brand Manager',
        'Product & Growth Manager',
        'Operations & Supply Chain Manager',
        'HR Business Partner / Talent Lead',
      ],
      sectors: [
        'Banking, Financial Services & FinTech',
        'IT, SaaS & Management Consulting',
        'FMCG, Retail & E-Commerce',
        'Manufacturing, Logistics & Supply Chain',
        'Healthcare Management & Pharmaceuticals',
        'Startups, Venture Ecosystems & Family Business',
      ],
      higherStudies:
        'Graduates can advance to doctoral management programs (Ph.D. / Fellow Programme in Management), executive leadership certifications, or specialized global credentials (CFA, PMP, SHRM).',
    },
  },
  {
    slug: 'research-electronics-and-communication-engineering',
    code: 'M.S / Ph.D. ECE',
    degree: 'M.S (Research) / Ph.D',
    level: 'PHD',
    levelLabel: 'Research / Doctoral',
    duration: 'Full-Time / Part-Time',
    department: 'Department of Electronics and Communication Engineering',
    title: 'Electronics and Communication Engineering (Research)',
    shortTitle: 'Ph.D. ECE',
    tone: 'navy',
    icon: Microscope,
    summary:
      'Conduct advanced doctoral or research-track study in VLSI, wireless communication, embedded systems, and signal processing.',
    description:
      'The M.S. (Research) and Ph.D. programme in Electronics and Communication Engineering at SRM TRP Engineering College supports scholars pursuing high-impact research across next-generation communication networks, semiconductor and VLSI design, embedded intelligence, biomedical signal processing, and IoT architectures. Researchers benefit from dedicated laboratory infrastructure, faculty mentorship, patent filing support, and publication guidance aligned with international Q1/Q2 journals.',
    highlights: [
      'Wireless, 5G/6G & Optical Communication Research',
      'Low-Power VLSI, CMOS & Semiconductor Architectures',
      'Signal, Image & Biomedical Processing',
      'Embedded Systems, IoT & Edge Intelligence',
      'Publication & Patent Filing Mentorship',
      'Anna University Affiliated Research Framework',
    ],
    eligibility: {
      regular: [
        'As per AICTE and Anna University norms for M.S. (Research) and Ph.D. admissions.',
        'Relevant Postgraduate / Undergraduate qualification in Electronics, Communication, or allied disciplines with qualifying research entrance criteria.',
      ],
      international:
        'International research scholars should hold recognized equivalent degrees and apply in accordance with Anna University and Study in India guidelines.',
    },
    scope: {
      overview:
        'Research scholars in ECE drive breakthroughs in semiconductor design, telecom infrastructure, smart sensors, and academic innovation globally.',
      roles: [
        'Research Scientist / R&D Engineer',
        'University Faculty / Professor',
        'Principal VLSI / Systems Architect',
        'Telecom Standards Researcher',
        'Deep-Tech Startup Founder',
        'Postdoctoral Fellow',
      ],
      sectors: [
        'Global Semiconductor & Telecom R&D Centers',
        'Universities & National Research Laboratories',
        'Aerospace, Defence & Space Organizations',
        'Medical Imaging & Diagnostic Tech',
        'Deep-Tech Innovation Hubs',
      ],
      higherStudies:
        'Opens doors to international postdoctoral fellowships, collaborative global research grants, and senior academic leadership.',
    },
  },
  {
    slug: 'research-mechanical-engineering',
    code: 'M.S / Ph.D. MECH',
    degree: 'M.S (Research) / Ph.D',
    level: 'PHD',
    levelLabel: 'Research / Doctoral',
    duration: 'Full-Time / Part-Time',
    department: 'Department of Mechanical Engineering',
    title: 'Mechanical Engineering (Research)',
    shortTitle: 'Ph.D. Mechanical',
    tone: 'crimson',
    icon: Cog,
    summary:
      'Advance knowledge in thermal sciences, advanced manufacturing, materials engineering, robotics, and sustainable energy.',
    description:
      'The M.S. (Research) and Ph.D. programme in Mechanical Engineering fosters original investigation in thermal engineering, renewable energy systems, advanced materials, robotics, automation, and sustainable manufacturing. Supported by fully equipped research labs and experienced faculty mentors, scholars publish in indexed journals, file patents, and collaborate on industry-relevant engineering challenges.',
    highlights: [
      'Thermal Sciences, CFD & Clean Energy Systems',
      'Advanced Materials, Composites & Metallurgy',
      'Robotics, Automation & Smart Manufacturing',
      'CAD/CAE Optimization & Vibration Analysis',
      'Patent Development & Indexed Journal Publishing',
      'Industry & Academic Research Collaborations',
    ],
    eligibility: {
      regular: [
        'As per AICTE and Anna University norms for M.S. (Research) and Ph.D. admissions.',
        'Relevant engineering degree in Mechanical, Thermal, Production, Aerospace, or allied fields fulfilling university research admission norms.',
      ],
      international:
        'International applicants must hold equivalent recognized degrees and follow Anna University and Study in India admission procedures.',
    },
    scope: {
      overview:
        'Doctoral and M.S. (Research) graduates in Mechanical Engineering lead R&D across clean energy, aerospace, automotive electrification, and precision manufacturing industries.',
      roles: [
        'R&D Lead / Principal Engineer',
        'University Professor / Academic Researcher',
        'CFD & Thermal Modeling Specialist',
        'Materials & Manufacturing Scientist',
        'EV & Robotics Systems Researcher',
        'Postdoctoral Research Fellow',
      ],
      sectors: [
        'Automotive, EV & Aerospace R&D Labs',
        'Clean Energy & Power Systems Research',
        'Higher Education & Technical Institutions',
        'Advanced Manufacturing & Robotics',
        'Industrial Testing & Innovation Centers',
      ],
      higherStudies:
        'Prepares scholars for global postdoctoral positions, sponsored R&D grants, and senior technical or academic leadership.',
    },
  },
  {
    slug: 'research-physics',
    code: 'M.S / Ph.D. Physics',
    degree: 'M.S (Research) / Ph.D',
    level: 'PHD',
    levelLabel: 'Research / Doctoral',
    duration: 'Full-Time / Part-Time',
    department: 'Department of Physics',
    title: 'Physics (Research)',
    shortTitle: 'Ph.D. Physics',
    tone: 'green',
    icon: Atom,
    summary:
      'Pursue fundamental and applied research in materials science, photonics, nanotechnology, and condensed matter physics.',
    description:
      'The M.S. (Research) and Ph.D. programme in Physics offers scholars a rigorous environment for experimental and theoretical research in condensed matter physics, nanomaterials, thin films, optics/photonics, crystal growth, and energy materials. With active faculty publication records and interdisciplinary engineering integration, researchers translate foundational physical science into next-generation technologies.',
    highlights: [
      'Condensed Matter & Materials Physics',
      'Nanomaterials, Thin Films & Energy Storage',
      'Optics, Photonics & Sensor Applications',
      'Crystal Growth & Spectroscopy Studies',
      'High-Impact Q1/Q2 Publication Guidance',
      'Interdisciplinary Engineering Collaboration',
    ],
    eligibility: {
      regular: [
        'As per AICTE and Anna University norms for M.S. (Research) and Ph.D. admissions.',
        'Master’s degree in Physics / Applied Physics or equivalent qualification recognized by Anna University.',
      ],
      international:
        'International scholars must submit recognized equivalent postgraduate transcripts and meet Anna University / Study in India research eligibility guidelines.',
    },
    scope: {
      overview:
        'Physics researchers contribute foundational innovations to semiconductors, solar and battery materials, quantum devices, optical communications, and higher education worldwide.',
      roles: [
        'Materials / Applied Physicist',
        'Research Scientist',
        'University Faculty / Assistant Professor',
        'Semiconductor & Photonics Researcher',
        'Analytical & Instrumentation Specialist',
        'Postdoctoral Fellow',
      ],
      sectors: [
        'National & International Research Institutes',
        'Semiconductor, Solar & Energy Storage Labs',
        'Universities & Engineering Colleges',
        'Optical, Laser & Instrumentation Firms',
        'Materials Characterization & R&D Centers',
      ],
      higherStudies:
        'Direct pathway to international postdoctoral fellowships, collaborative scientific projects, and R&D leadership roles.',
    },
  },
];

export const getCourseBySlug = (slug) =>
  courses.find((course) => course.slug === slug);

export const getRelatedCourses = (currentCourse, count = 3) => {
  const sameLevel = courses.filter(
    (c) => c.slug !== currentCourse.slug && c.level === currentCourse.level
  );
  const otherLevel = courses.filter(
    (c) => c.slug !== currentCourse.slug && c.level !== currentCourse.level
  );
  return [...sameLevel, ...otherLevel].slice(0, count);
};
