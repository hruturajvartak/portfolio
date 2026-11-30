const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const profile = {
  name: 'Hruturaj (Raj) Vartak',
  fullName: 'Hruturaj Vartak',
  shortName: 'Raj Vartak',
  title: 'Engineering & Product Development Leader',
  specializations: ['Structural Engineering', 'Product Architecture', 'Global Team Leadership'],
  summary:
    '16+ years of engineering and product development experience in construction equipment and agricultural machinery, from hands-on design and failure investigation to leading structural development for excavators.',
  email: 'hruturaj.vartak@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hruturajvartak/',
  photo: img('profile.jpg'),
}

/** Career impact metrics, shown in the hero. */
export const heroMetrics = [
  { value: '16+', label: 'years of engineering and product development experience' },
  { value: '12', label: 'person engineering team across the US and China' },
  { value: '33%', label: 'shorter development cycle on one excavator program (9 to 6 months)' },
  { value: '61%', label: 'reduction in reported loading auger failures' },
]

export const companies = ['Zoomlion', 'John Deere', 'CNH Industrial', 'AGCO']

export const standards = [
  'CE Marking (EN 280)',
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
    'I have 16+ years of engineering and product development experience across construction equipment, agricultural machinery and structural systems. My career has progressed from hands-on mechanical design and failure investigation to leading a 12-person engineering team across the US and China.',
    'At Zoomlion, I led structural development for excavators and compact equipment, with responsibility for technical decisions, engineering execution, design validation and production readiness. My approach is to understand operating loads and failure mechanisms early, and balance structural performance, reliability, cost and manufacturability.',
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
          'I led a 12-person team of engineers, designers and an FEA analyst across the United States and China, responsible for structural development on excavator and compact equipment programs. The role covered technical direction, resource planning, engineering decisions and cross-functional coordination from concept through validation and production release.',
          'I focused on how engineering work was executed. I established component-specific design checklists, documentation standards and FEA review criteria, and tracked design issues through resolution. I also defined subsystem interface ownership across mechanical, hydraulic, electrical and controls teams so integration problems surfaced earlier.',
          'I worked with manufacturing engineering and suppliers so structural designs could be fabricated, inspected and industrialized within existing production capabilities. I also managed the department budget for engineering software, tooling, capital equipment and external training, and administered Teamcenter for BOM, drawing release and engineering change management.',
        ],
        outcomes: [
          { area: 'Product delivery', outcome: 'Three product launches approximately 10–15% ahead of schedule' },
          { area: 'Development efficiency', outcome: 'Reduced one excavator development cycle from nine months to six (about 33%)' },
          { area: 'Structural optimization', outcome: '12% lower structural weight and 25% lower peak stress than the baseline 15.5-tonne RTS excavator structural design, in analysis' },
          { area: 'Engineering validation', outcome: '1,000+ prototype loading cycles in structural durability evaluation, and approximately 92% agreement between FEA and strain measured on the prototype boom and stick' },
          { area: 'Subsystem reliability', outcome: 'Approximately 40% fewer subsystem failures following corrective actions' },
        ],
        afterOutcomes: [
          'Beyond structures, I supported hydraulic and power systems engineers by calculating structural loads, linkage forces and required cylinder forces for hydraulic system sizing. I also specified, sized and packaged swing gearboxes, travel drives and pump splitter gearboxes with suppliers, and designed structural components for a hydraulically actuated gripper attachment.',
        ],
        explore: [
          { label: 'Structural optimization of a 15.5-tonne RTS excavator', caseId: 'reduced-tail-swing-excavator' },
          { label: 'Structural development and validation of a 3.5-tonne excavator', caseId: 'zero-tail-swing-excavator' },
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
          'I designed structural components and assemblies for mini and compact excavators and supported mechanical-hydraulic integration, balancing performance, packaging, manufacturability and cost. The work ran from design and analysis through prototype validation, supplier coordination and production issue resolution.',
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
          'I investigated recurring loading auger failures across 63 augers, identified insufficient weld root penetration as the underlying manufacturing deficiency and recommended corrective actions that resulted in a 61% reduction in reported failures.',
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
      'Multibody dynamics, GD&T (ASME Y14.5) and tolerance stack-up',
    ],
  },
  {
    group: 'Product development and systems integration',
    items: [
      'DFMEA and DVP&R; structural durability evaluation with 1,000+ prototype loading cycles',
      'Mechanical-hydraulic systems integration: structural loads, linkage and cylinder forces',
      'Subsystem interface ownership and integration',
      'DFM, DFA, APQP and PPAP supplier qualification',
      'PLM: Teamcenter for BOM, drawing release and change management',
    ],
  },
  {
    group: 'Digital engineering',
    items: [
      'Digital twin prototype: sensors, edge computing, cloud and ML',
      'Instrumented prototype testing and data acquisition',
    ],
  },
]

export const tools = ['Creo', 'SolidWorks', 'Siemens NX', 'Inventor', 'AutoCAD', 'ANSYS Workbench', 'Abaqus', 'Teamcenter', 'Windchill', 'SAP (user level)', 'MS Project', 'Python']

export const education = [
  { degree: 'Masters in Engineering, Mechanical Engineering Technology', school: 'Pittsburg State University' },
  { degree: 'MBA', school: 'Sullivan University' },
  { degree: 'B.E., Mechanical Engineering', school: 'University of Mumbai' },
]

export const certifications = [
  { name: 'AI Strategy and Product Innovation', org: 'MIT xPRO' },
  { name: 'Designing AI Products', org: 'MIT xPRO' },
  { name: 'Design of Welded Structures and Connections', org: 'Blodgett' },
  { name: 'Principles of Leadership Excellence', org: 'MRA' },
]

/** Management methodology, drawn from the Zoomlion role. */
export const leadershipPractices = [
  {
    title: 'People leadership and development',
    points: [
      'Led a 12-person team of engineers, designers and an FEA analyst across the US and China.',
      'Established an Employee Development Program to identify competency gaps and build individual learning plans, later adopted by executive leadership and HR.',
      'Developed senior and lead engineers on technical and leadership tracks.',
      'Owned the department budget for tooling, software, capital equipment and external training.',
    ],
  },
  {
    title: 'Technical governance',
    points: [
      'Established component-specific design checklists, documentation standards and FEA review criteria.',
      'Introduced risk-based design approvals and tracked design issues through resolution.',
      'Implemented ECR and ECO change management through the production release gate, with Teamcenter for drawing release and BOM structure.',
    ],
  },
  {
    title: 'Product development execution and validation',
    points: [
      'Translated DFMEA failure modes into DVP&R test requirements.',
      'Ran structural durability evaluation with 1,000+ loading cycles on instrumented prototypes.',
      'Moved simulation and prototype validation earlier, which helped cut one excavator development cycle from nine months to six.',
      'Delivered three product launches about 10–15% ahead of schedule.',
    ],
  },
  {
    title: 'Cross-functional integration and continuous improvement',
    points: [
      'Coordinated engineering work across teams in the US and China.',
      'Defined subsystem interface ownership across mechanical, hydraulic, electrical and controls engineers.',
      'Worked with manufacturing engineering and suppliers on DFM, DFA, weld and NDT specifications and fixture requirements.',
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
    title: '21-tonne excavator digital twin prototype',
    summary: 'Prototype for monitoring the durability and reliability of heavy structural systems under dynamic loads.',
    points: [
      'Sensor network for strain, vibration and pressure on structural components',
      'IoT gateways for real-time monitoring and cloud data analysis',
      'Digital twin model for anomaly detection and lifecycle prediction',
    ],
    tags: ['Digital twins', 'IoT integration', 'Structural monitoring'],
    image: { src: img('digital-twin.png'), alt: 'Excavator digital twin prototype IoT architecture: sensors, edge gateway, cloud and dashboard' },
  },
  {
    title: 'Cabin ergonomics and visibility',
    summary: 'Operator ergonomics and field of view for an excavator cabin.',
    points: [
      'Ergonomic assessment in Creo Manikin for reach zones and control layout',
      'Field-of-view analysis with reference to ISO 5006: masking, blind-spot reduction, mirror and camera placement',
      'Validation with operators and product management',
    ],
    tags: ['Ergonomic simulation', 'Field of view', 'Creo'],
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
