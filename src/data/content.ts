const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const profile = {
  name: 'Hruturaj (Raj) Vartak',
  fullName: 'Hruturaj Vartak',
  shortName: 'Raj Vartak',
  title: 'Mechanical Engineering Leader',
  tagline:
    'Mechanical Engineering Leader with 16+ years leading structural and fluid systems engineering across Zoomlion Heavy Industries, John Deere Harvester Works, CNH Industrial, and AGCO.',
  summary:
    '16+ years leading structural and fluid systems engineering for excavators, cranes and harvesters, from first CAD sketch and FEA correlation to durability validation and launch.',
  email: 'hruturaj.vartak@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hruturajvartak/',
  photo: img('profile.jpg'),
  focus: 'Structural & fluid systems · Heavy equipment',
}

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


export const stats = [
  { value: '16+', label: 'Years Experience' },
  { value: '3', label: 'Product Launches (10-15% ahead of schedule)' },
  { value: '92%', label: 'FEA-to-Test Correlation Accuracy' },
  { value: '40%', label: 'Reduction in Subsystem Failures' },
]

export type Role = { title: string; dates: string; bullets: string[] }
export type Job = { company: string; location: string; roles: Role[] }

export const experience: Job[] = [
  {
    company: 'Zoomlion Heavy Industries, North America',
    location: 'Yorkville, WI, USA',
    roles: [
      {
        title: 'Engineering Manager, Structures',
        dates: 'Apr 2022 – Mar 2025',
        bullets: [
          'Led a 12-person team of engineers, designers and FEA resources across the US and China on excavator and compact equipment programs, setting priorities and schedules and chairing design reviews from concept through validation.',
          'Delivered 3 product launches about 10 to 15% ahead of schedule and reduced one excavator development cycle from about 9 months to 6 through earlier simulation, closer coordination and structured validation.',
          'Set up design review practices (component checklists, calculation and FEA reviews, documentation standards), tracked open issues to closure, and implemented ECR and ECO change management through the production release gate.',
          'Planned and ran DVP&R validation with 1,000+ cycle durability testing on instrumented prototypes, with FEA matching measured strain within about 92% on one prototype; corrective actions reduced subsystem failures about 40%.',
          'Defined interface ownership across mechanical, hydraulic, electrical and controls engineers, contributing to about 40% fewer integration issues.',
          'Worked with plant manufacturing engineering and suppliers on DFM, DFA, weld and NDT specification and fixture requirements, and qualified suppliers through APQP and PPAP into production.',
          'Set up and administered Teamcenter for drawing release, engineering change notices and BOM structure.',
          'Cut dead weight 12% and peak stress 25% on a 15.5t reduced tail swing excavator structure while holding buckling resistance and fatigue-life requirements.',
          'Owned the department budget for tooling, software, capital equipment and external training, and took 10% out of product cost through VAVE and part standardization.',
          'Designed structural components for a hydraulically actuated gripper attachment for excavators.',
          'Specified, sized and packaged swing gearboxes, travel drives and pump splitter gearboxes with suppliers.',
        ],
      },
      {
        title: 'Senior Engineer',
        dates: 'Jan 2022 – Mar 2022',
        bullets: [
          'Led mechanical engineering on earthmoving programs, coordinating structural, hydraulic and controls engineers through design reviews, DFMEA, prototype development and validation.',
        ],
      },
      {
        title: 'Mechanical Engineer II',
        dates: 'Apr 2019 – Dec 2021',
        bullets: [
          'Designed structural and hydraulic subsystems, components and assemblies for mini and compact excavators, considering performance, packaging, manufacturability and cost.',
          'Supported design reviews, validation, supplier coordination and engineering changes, and worked with manufacturing and quality teams to resolve design issues.',
        ],
      },
    ],
  },
  {
    company: 'John Deere Harvester Works',
    location: 'East Moline, IL, USA',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'Oct 2014 – Apr 2019',
        bullets: [
          'Found insufficient weld root penetration as the cause of a recurring loading auger structural failure, and coordinated corrective actions with suppliers (weld penetration controls, standardized work instructions, process audits), reducing reported failures about 61%.',
          'Led design and industrialization of injection-molded components through APQP and PPAP into volume production, with material selection and mold design reviews with tooling suppliers.',
          'Designed and validated welded steel frames and fabricated assemblies for harvesting equipment, working with manufacturing, quality and supplier engineering.',
        ],
      },
    ],
  },
  {
    company: 'CNH Industrial',
    location: 'Fargo, ND, USA',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'Oct 2013 – Sep 2014',
        bullets: [
          'Updated mechanical designs, CAD models and drawings for agricultural equipment, and worked with manufacturing to resolve design and production issues.',
        ],
      },
    ],
  },
  {
    company: 'AGCO Corporation',
    location: 'Hesston, KS, USA',
    roles: [
      {
        title: 'Design Engineer (Contract)',
        dates: 'Mar 2013 – Aug 2013',
        bullets: [
          'Designed stamped hoods, guards, brackets and mounting hardware, working with stamping suppliers on tooling design, blank development and manufacturability.',
        ],
      },
    ],
  },
  {
    company: 'Facade India Testing Inc.',
    location: 'Thane, Maharashtra, India',
    roles: [
      {
        title: 'Design Engineer',
        dates: '2006 – 2010',
        bullets: [
          'Engineered formed and extruded panel assemblies, connections and anchorage for building facade systems, with submittals and mock-up and certification testing alongside fabricators.',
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

export const skills = {
  core: [
    'Welded and fabricated steel structures and frames',
    'Load-sense hydraulic and electro-hydraulic fluid systems',
    'FEA in ANSYS and Abaqus, with correlations within 92% of physical test results',
    'DFMEA / DVP&R',
    '1000+ cycle durability validation',
    'Pressure equipment certification: CE marking (EN 280), ANSI, CSA, ISO',
    'APQP / PPAP and supplier qualification',
    'Digital twin implementation (sensors, edge computing, cloud, ML)',
  ],
  software: ['Creo', 'SolidWorks', 'NX', 'AutoCAD', 'Teamcenter', 'Windchill'],
  education: [
    { degree: 'B.E., Mechanical Engineering', school: 'University of Mumbai' },
    { degree: 'Masters in Engineering, Mechanical Engineering Technology', school: 'Pittsburg State University' },
    { degree: 'MBA', school: 'Sullivan University' },
  ],
  certifications: [
    { name: 'AI Strategy', org: 'MIT xPRO' },
    { name: 'AI Product Design', org: 'MIT xPRO' },
  ],
}
