const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const profile = {
  name: 'Hruturaj (Raj) Vartak',
  fullName: 'Hruturaj Vartak',
  shortName: 'Raj Vartak',
  title: 'Engineering & Product Development Leader',
  specializations: ['Structural Engineering', 'Product Architecture', 'Global Team Leadership'],
  tagline:
    'Mechanical Engineering Leader with 16+ years leading structural and fluid systems engineering across Zoomlion Heavy Industries, John Deere Harvester Works, CNH Industrial, and AGCO.',
  summary:
    '16+ years leading structural and fluid systems engineering for excavators, cranes and harvesters, from first CAD sketch and FEA correlation to durability validation and launch.',
  email: 'hruturaj.vartak@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hruturajvartak/',
  photo: img('profile.jpg'),
}

/** Career impact metrics, shown in the hero. */
export const heroMetrics = [
  { value: '16+', label: 'years of engineering experience' },
  { value: '12', label: 'person global engineering team, US and China' },
  { value: '3', label: 'product launches, about 10–15% ahead of schedule' },
  { value: '9 → 6', label: 'month development cycle on one excavator program' },
]

export const companies = ['Zoomlion', 'John Deere', 'CNH Industrial', 'AGCO']

export const standards = [
  'CE Marking (EN 280)',
  'ANSI',
  'CSA',
  'ISO 5006',
  'ISO 3471',
  'ISO 3449',
  'ISO 10262',
  'ISO 12117-2',
  'APQP / PPAP',
]



export type Role = {
  title: string
  dates: string
  paragraphs: string[]
  outcomes?: { area: string; outcome: string }[]
  afterOutcomes?: string[]
  explore?: { label: string; caseId: string }[]
}
export type Job = { company: string; location: string; dates: string; roles: Role[] }

export const professionalProfile = {
  heading: 'Engineering leadership grounded in product development',
  paragraphs: [
    'My career spans 16+ years of engineering and product development across heavy mobile equipment, agricultural machinery and engineered structural systems. I progressed from component design and manufacturing support to leading international engineering teams responsible for structural development, product validation and production readiness.',
    'My approach combines technical depth with engineering governance: understanding physical failure mechanisms, making disciplined design trade-offs, developing engineering capabilities and translating product requirements into reliable, manufacturable solutions.',
  ],
}

export const experience: Job[] = [
  {
    company: 'Zoomlion Heavy Industries, North America',
    location: 'Yorkville, Wisconsin, USA',
    dates: 'April 2019 – March 2025',
    roles: [
      {
        title: 'Engineering Manager, Structures',
        dates: 'April 2022 – March 2025',
        paragraphs: [
          'I led a 12-person engineering team across the United States and China, responsible for structural development across excavator and compact equipment programs. My role combined technical direction, resource planning, engineering decisions and cross-functional coordination from concept development through validation and production release.',
          'A central focus was improving how engineering work was executed. I established component-level design checklists, calculation and FEA review requirements, documentation standards and structured issue-closure practices. I also defined subsystem interface ownership across mechanical, hydraulic, electrical and controls teams to reduce integration problems earlier in development.',
          'I worked closely with manufacturing engineering and suppliers to ensure structural designs could be fabricated, inspected and industrialized within existing production capabilities. My responsibilities also included departmental budgets, engineering software and tooling, capital equipment, external training and Teamcenter administration for BOM, drawing release and engineering change management.',
        ],
        outcomes: [
          { area: 'Product delivery', outcome: 'Three product launches approximately 10–15% ahead of schedule' },
          { area: 'Development efficiency', outcome: 'Reduced one excavator development cycle from nine months to six' },
          { area: 'Structural optimization', outcome: '12% lower frame weight and 25% lower peak stress on a 15.5-ton RTS excavator structure' },
          { area: 'Engineering validation', outcome: '1,000+ durability test cycles and approximately 92% FEA-to-measured strain agreement on one prototype' },
          { area: 'Product integration', outcome: 'Approximately 40% fewer integration issues and 40% fewer subsystem failures following corrective actions' },
          { area: 'Product cost', outcome: '10% reduction through value analysis, value engineering and part standardization' },
        ],
        afterOutcomes: [
          'My technical involvement extended beyond structural design to hydraulic attachments, swing and travel drives, pump splitter gearboxes, subsystem packaging and supplier technical reviews.',
        ],
        explore: [
          { label: 'Structural optimization of a 15.5-ton RTS excavator', caseId: 'reduced-tail-swing-excavator' },
          { label: 'Structural development and validation of a 3.5-ton excavator', caseId: 'zero-tail-swing-excavator' },
        ],
      },
      {
        title: 'Senior Engineer',
        dates: 'January 2022 – March 2022',
        paragraphs: [
          'I led mechanical engineering activities on earthmoving equipment programs, coordinating structural, hydraulic and controls engineering through design reviews, DFMEA, prototype development and validation. This role marked my transition from component-level engineering to broader technical coordination and program execution.',
        ],
      },
      {
        title: 'Mechanical Engineer II',
        dates: 'April 2019 – December 2021',
        paragraphs: [
          'I designed structural and hydraulic components and assemblies for mini and compact excavators, balancing performance, packaging, manufacturability and cost. My work extended from engineering design and analysis to prototype validation, supplier coordination and production issue resolution, building the technical foundation for my subsequent leadership responsibilities.',
        ],
      },
    ],
  },
  {
    company: 'John Deere Harvester Works',
    location: 'East Moline, Illinois, USA',
    dates: 'October 2014 – April 2019',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'October 2014 – April 2019',
        paragraphs: [
          'My work supporting agricultural equipment development focused on structural reliability, component design and industrialization. I designed and validated welded steel frames and fabricated assemblies, collaborating with manufacturing, quality and supplier engineering teams to address design and production requirements.',
          'One of my key assignments involved investigating recurring loading auger failures. The investigation identified insufficient weld root penetration as the underlying manufacturing issue. Working with suppliers on welding controls, standardized work instructions and process audits contributed to a 61% reduction in reported failures.',
          'I also led the design and industrialization of injection-molded components, working with tooling suppliers on material selection and mold design reviews and supporting APQP and PPAP through volume production.',
        ],
        explore: [
          { label: 'Loading auger structural failure and root-cause investigation', caseId: 'loading-auger-failure' },
        ],
      },
    ],
  },
  {
    company: 'CNH Industrial',
    location: 'Fargo, North Dakota, USA',
    dates: 'October 2013 – September 2014',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'October 2013 – September 2014',
        paragraphs: [
          'I supported agricultural equipment engineering through mechanical design updates, CAD modeling and drawing development. Working with manufacturing teams, I helped resolve design and production issues and translate engineering changes into practical manufacturing solutions.',
        ],
      },
    ],
  },
  {
    company: 'AGCO Corporation',
    location: 'Hesston, Kansas, USA',
    dates: 'March 2013 – August 2013',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'March 2013 – August 2013',
        paragraphs: [
          'I designed stamped sheet-metal hoods, guards, brackets and mounting hardware for agricultural equipment. My work involved collaboration with stamping suppliers on tooling design, blank development and manufacturability, connecting component geometry with production-process requirements.',
        ],
      },
    ],
  },
  {
    company: 'Facade India Testing Inc.',
    location: 'Thane, Maharashtra, India',
    dates: '2006 – 2010',
    roles: [
      {
        title: 'Design Engineer',
        dates: '2006 – 2010',
        paragraphs: [
          'I began my engineering career developing formed and extruded panel assemblies, structural connections and anchorage systems for building facades. I supported technical submittals, mock-up development and certification testing in collaboration with fabricators, establishing an early foundation in structural design, manufacturing and physical verification.',
        ],
      },
    ],
  },
]

export const patents = [
  {
    id: 'US11603643B2',
    url: 'https://patents.google.com/patent/US11603643B2',
    title: 'Combination Tie Down Lug and Step Riser',
    abstract:
      'A combination tie-down lug and step riser includes a foot support portion, a hold-down loop, and a mounting portion, preferably fabricated from a single piece of material. The foot support portion includes projections extending upward from a top edge. The hold-down loop extends from one end of the footrest portion with a U-shaped opening positioned along a horizontal axis. The mounting portion extends from the opposing end and is attached to an excavator base by welding or other suitable method.',
  },
  {
    id: 'US11886218B2',
    url: 'https://patents.google.com/patent/US11886218B2',
    title: 'One-Handed Joystick for Cranes',
    abstract:
      'A one-handed joystick for cranes allows an operator to make all necessary motions with a single hand and arm. Includes a rotatable cylinder bar, rotatable ring, industrial joystick base, rocker switch, and push-button switches. Motions control raising and lowering auxiliary and main hoists, luffing, slewing, and telescoping boom extension. A Deadman\u2019s switch may be installed on the back side of the rotatable cylinder bar.',
  },
]

export const competencies = [
  {
    group: 'Engineering leadership',
    items: [
      'Global team leadership across the US and China',
      'Design reviews, checklists and documentation standards',
      'Departmental budgets, tooling and capital equipment',
      'Developing senior and lead engineers',
    ],
  },
  {
    group: 'Structural engineering',
    items: [
      'Welded and fabricated steel structures and frames',
      'FEA in ANSYS and Abaqus: static, buckling, fatigue and modal',
      'FEA-to-test strain correlation',
      'Weld and fatigue failure investigation',
    ],
  },
  {
    group: 'Product development and systems integration',
    items: [
      'DFMEA and DVP&R; 1,000+ cycle durability validation',
      'Load-sense hydraulic and electro-hydraulic fluid systems',
      'Subsystem interface ownership and integration',
      'DFM, DFA, APQP and PPAP supplier qualification',
    ],
  },
  {
    group: 'Digital engineering',
    items: [
      'Digital twin implementation: sensors, edge computing, cloud and ML',
      'Instrumented prototype testing and data acquisition',
      'Teamcenter administration: BOM, drawing release and change management',
    ],
  },
]

export const tools = ['Creo', 'SolidWorks', 'NX', 'AutoCAD', 'ANSYS', 'Abaqus', 'Teamcenter', 'Windchill']

export const education = [
  { degree: 'Masters in Engineering, Mechanical Engineering Technology', school: 'Pittsburg State University' },
  { degree: 'MBA', school: 'Sullivan University' },
  { degree: 'B.E., Mechanical Engineering', school: 'University of Mumbai' },
]

export const certifications = [
  { name: 'AI Strategy', org: 'MIT xPRO' },
  { name: 'AI Product Design', org: 'MIT xPRO' },
]

/** Management methodology, drawn from the Zoomlion role. */
export const leadershipPractices = [
  {
    title: 'People leadership and development',
    points: [
      'Led a 12-person team of engineers, designers and FEA resources across the US and China.',
      'Developed senior and lead engineers on technical and leadership tracks.',
      'Owned the department budget for tooling, software, capital equipment and external training.',
    ],
  },
  {
    title: 'Technical governance',
    points: [
      'Established component-level design checklists, calculation and FEA review requirements and documentation standards.',
      'Tracked open issues to closure with structured issue-closure practices.',
      'Implemented ECR and ECO change management through the production release gate, with Teamcenter for drawing release and BOM structure.',
    ],
  },
  {
    title: 'Product development execution and validation',
    points: [
      'Translated DFMEA failure modes into DVP&R test requirements.',
      'Ran 1,000+ cycle durability testing on instrumented prototypes.',
      'Delivered three product launches about 10–15% ahead of schedule and cut one development cycle from nine months to six.',
    ],
  },
  {
    title: 'Cross-functional integration and continuous improvement',
    points: [
      'Defined subsystem interface ownership across mechanical, hydraulic, electrical and controls engineers, contributing to about 40% fewer integration issues.',
      'Worked with manufacturing engineering and suppliers on DFM, DFA, weld and NDT specifications and fixture requirements.',
      'Took 10% out of product cost through value analysis, value engineering and part standardization.',
    ],
  },
]

export type Project = {
  title: string
  summary: string
  points: string[]
  tags: string[]
  image?: { src: string; alt: string }
}

export const additionalProjects: Project[] = [
  {
    title: '21-ton excavator digital twin',
    summary: 'Durability and reliability monitoring for heavy structural systems under dynamic loads.',
    points: [
      'Sensor network for strain, vibration and pressure on structural components',
      'IoT gateways for real-time monitoring and cloud data analysis',
      'Digital twin model for anomaly detection and lifecycle prediction',
    ],
    tags: ['Digital twins', 'IoT integration', 'Structural monitoring'],
    image: { src: img('digital-twin.png'), alt: 'Excavator digital twin IoT architecture: sensors, edge gateway, cloud and dashboard' },
  },
  {
    title: 'Cabin ergonomics and visibility',
    summary: 'Operator comfort, visibility and safety for an excavator cabin to ISO 5006.',
    points: [
      'Ergonomic assessment in Creo Manikin for reach zones and control layout',
      'Visibility analysis: masking, blind-spot reduction, mirror and camera placement',
      'Validation with operators and product management',
    ],
    tags: ['ISO 5006', 'Ergonomic simulation', 'Creo'],
    image: { src: img('cabin-1.jpg'), alt: 'Operator reach-zone ergonomic study inside an excavator cabin' },
  },
  {
    title: 'Excavator arm structural optimization',
    summary: 'Arm (stick) design with pin geometry and contour optimized for strength and reach.',
    points: [
      'Boom, bucket and pin geometry defined for the required reach',
      'Box and trapezoidal cross-sections modeled in Creo; Q345 steel selected',
      'Tapers, gussets and reinforcements added at FEA hot spots',
    ],
    tags: ['FEA', 'Creo', 'Structural analysis'],
    image: { src: img('excavator-arm.jpg'), alt: 'FEA stress contour on an excavator arm' },
  },
  {
    title: 'Excavator frame topology optimization',
    summary: 'Frame weight reduction while maintaining durability and safety.',
    points: [
      'Topology optimization on high-stress regions',
      'Validated with static and fatigue FEA',
      'Reinforced geometry implemented in production',
    ],
    tags: ['ANSYS', 'Topology optimization', 'Lightweight design'],
  },
]
