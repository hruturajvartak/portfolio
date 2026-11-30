const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'defs'; items: { term: string; text: string }[] }
  | { type: 'formula'; text: string }
  | { type: 'table'; head: [string, string]; rows: [string, string][] }
  | { type: 'figures'; items: { src: string; alt: string; caption?: string }[] }

export type Section = { heading: string; blocks: Block[] }

export type CaseStudy = {
  id: string
  title: string
  subtitle?: string
  tags: string[]
  highlights: { value: string; label: string }[]
  /** Always visible: the opening of the story. */
  intro: Section
  /** Revealed with "Read the full case study". */
  sections: Section[]
  takeaway: string
}

export const caseStudiesLead =
  'Three projects spanning structural architecture, product development, physical validation and field reliability.'

export const caseStudiesNote =
  'Case studies are based on actual professional experience. Selected visuals have been edited for personnel privacy or recreated for technical illustration. Proprietary information has been omitted.'

export const caseStudies: CaseStudy[] = [
  {
    id: 'reduced-tail-swing-excavator',
    title: 'Structural Optimization of a 15.5-Tonne Reduced Tail-Swing Excavator',
    tags: [
      'Structural architecture',
      'Product development',
      'FEA-driven optimization',
      'Engineering leadership',
      'Design for manufacturing',
    ],
    highlights: [
      { value: '12%', label: 'lower upper-frame weight than the baseline design, in analysis' },
      { value: '25%', label: 'lower peak stress than the baseline design, in analysis' },
    ],
    intro: {
      heading: 'The challenge',
      blocks: [
        {
          type: 'p',
          text: 'Developing a reduced tail-swing excavator is not simply a matter of shortening the rear of an existing machine. Every inch removed from the tail changes the relationship between structural load paths, counterweight positioning, machine stability and component packaging.',
        },
        {
          type: 'p',
          text: 'As Engineering Manager at Zoomlion North America, I led structural development of a 15.5-tonne reduced tail-swing excavator for roadway construction, urban infrastructure and confined job sites in North America. To meet market demand, the rear overhang was reduced from approximately 40 inches to 8 inches.',
        },
        {
          type: 'p',
          text: 'Moving the counterweight forward and repositioning the boom tower closer to the swing centerline altered the structural load paths, introducing critical stress concentrations at the rear counterweight mounting interface, boom tower-to-bulkhead transition and swing bearing interface.',
        },
        {
          type: 'p',
          text: 'The challenge was to resolve these concerns without compromising machine stability, increasing frame weight or introducing unnecessary manufacturing complexity.',
        },
      ],
    },
    sections: [
      {
        heading: 'Engineering constraints',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'Weight and stability', text: 'Control frame mass and center-of-gravity positioning to preserve over-side lifting performance.' },
              { term: 'Structural integrity', text: 'Target a minimum static safety factor of 1.60 at critical locations while addressing buckling and fatigue requirements.' },
              { term: 'Packaging', text: 'Maintain cab clearance, boom-tuck geometry, cylinder envelopes and service access within the 102-inch transport width.' },
              { term: 'Manufacturability', text: 'Use existing heavy-plate cutting, forming and welded fabrication capabilities.' },
              { term: 'Standards', text: 'Address ISO 10567 lifting capacity and ISO 5006 visibility requirements at machine level.' },
              { term: 'Schedule', text: 'Complete structural development and engineering verification within the product development timeline.' },
            ],
          },
        ],
      },
      {
        heading: 'Evaluating the alternatives',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'External reinforcement', text: 'Doublers and gussets could reduce localized stress but introduce additional mass and fatigue-sensitive weld transitions.' },
              { term: 'Bolted flange tower', text: 'This alternative introduced joint mass, machining requirements and packaging conflicts with the cab and boom-cylinder envelopes.' },
              { term: 'Integrated load-path and plate-thickness optimization', text: 'The selected approach improved geometry, thickness distribution and internal load transfer within the revolving frame. The rejected flange tower concept was distinct from the selected three-section modular frame architecture.' },
            ],
          },
        ],
      },
      {
        heading: 'From analysis to engineering decisions',
        blocks: [
          {
            type: 'p',
            text: 'The team used free-body diagrams, pin-reaction calculations and critical load-path identification before progressing to ANSYS static structural and linear buckling analyses under digging, breakout and lifting loads.',
          },
          { type: 'p', text: 'The analysis informed four principal improvements:' },
          {
            type: 'ul',
            items: [
              'Widened and increased the rear counterweight mounting plate thickness to 25 mm, with additional horizontal bolting support.',
              'Refined the right-side boom tower-to-bulkhead transition to reduce abrupt stiffness changes.',
              'Improved internal load transfer around the swing bearing interface.',
              'Removed unnecessary material from comparatively low-stress regions.',
            ],
          },
          {
            type: 'p',
            text: 'As engineering manager, I approved a modular three-section frame architecture with potential reuse across 13–17-tonne classes. I guided architectural decisions, challenged analysis assumptions, reviewed structural trade-offs and checked compatibility with machine-level requirements. Individual component design and analysis were done by engineers on the team.',
          },
        ],
      },
      {
        heading: 'Engineering evidence',
        blocks: [
          {
            type: 'figures',
            items: [
              {
                src: img('case-studies/rts-frame-baseline.webp'),
                alt: 'Baseline upper frame of the 15.5-tonne reduced tail-swing excavator, previous design iteration',
              },
              {
                src: img('reduced-tail-swing-2.png'),
                alt: 'Von Mises stress results for the upper frame, with the counterweight mounting plate increased to 25 mm',
              },
            ],
          },
        ],
      },
      {
        heading: 'The outcome',
        blocks: [
          {
            type: 'table',
            head: ['Engineering metric (analysis)', 'Result'],
            rows: [
              ['Upper-frame weight vs. baseline design', '12% reduction'],
              ['Peak stress vs. baseline design', '25% reduction'],
              ['Baseline counterweight mounting stress', '211.55 MPa'],
              ['Optimized counterweight mounting stress', '179.20–188.73 MPa'],
              ['Local counterweight mounting stress', '10.8–15.3% reduction'],
            ],
          },
          {
            type: 'p',
            text: 'These are analytical design outcomes comparing the baseline and optimized structural designs. Buckling and fatigue requirements were evaluated through engineering analysis. The 25% figure is the overall peak stress; the counterweight mounting reduction is a separate, local result. The project had not reached commercial field launch before my departure, so these results have not been validated in the field.',
          },
        ],
      },
    ],
    takeaway:
      'Structural optimization is not about removing as much material as possible or reinforcing every region with elevated stress. It is about placing material where it contributes most effectively to stiffness, strength and durability. Structural performance, machine architecture, manufacturing capability and product requirements must be evaluated together.',
  },
  {
    id: 'zero-tail-swing-excavator',
    title: 'Structural Development and Validation of a 3.5-Tonne Zero Tail-Swing Excavator',
    tags: [
      'Structural engineering',
      'Product development',
      'FEA-to-test correlation',
      'Design validation',
      'Subsystem integration',
    ],
    highlights: [
      { value: '~92%', label: 'agreement between FEA and measured strain on the prototype boom and stick' },
      { value: '1,000+', label: 'prototype loading cycles in structural durability evaluation' },
      { value: '40%', label: 'reduction in subsystem failures' },
    ],
    intro: {
      heading: 'The challenge',
      blocks: [
        {
          type: 'p',
          text: 'A compact excavator may weigh only 3.5 tonnes, but its structural components must withstand demanding digging forces, repetitive impact loads, off-axis loading and lifting operations within a constrained machine architecture.',
        },
        {
          type: 'p',
          text: 'At Zoomlion North America, I was responsible for structural development and validation of front work equipment on a 3.5-tonne zero tail-swing platform, taking the boom design from concept through engineering release.',
        },
        {
          type: 'p',
          text: 'Critical regions included the boom-foot lugs, boom bend, cylinder mounting bosses and stick clevises. Hydraulic hoses, sensors and electrical harnesses introduced additional durability and serviceability considerations.',
        },
        {
          type: 'p',
          text: 'The challenge was to develop a reliable, lightweight and manufacturable front linkage while ensuring simulation results accurately represented physical machine behavior.',
        },
      ],
    },
    sections: [
      {
        heading: 'Engineering constraints',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'Weight and packaging', text: 'Maintain compact linkage geometry, cylinder clearances and routing without unnecessary mass.' },
              { term: 'Durability', text: 'Withstand hydraulic stall forces, off-axis loading, repetitive digging and dynamic impacts.' },
              { term: 'Manufacturability', text: 'Use conventional structural steel, welded box sections and existing supplier capabilities.' },
              { term: 'Integration', text: 'Protect hoses, sensors and harnesses throughout the operating envelope.' },
              { term: 'Validation', text: 'Establish simulation-to-strain agreement through structured DVP&R.' },
              { term: 'Standards', text: 'Address ISO 10567 lifting capacity and separate machine-level stability verification.' },
              { term: 'Schedule', text: 'Resolve structural and subsystem vulnerabilities before production release.' },
            ],
          },
        ],
      },
      {
        heading: 'Evaluating the alternatives',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'Conventional reinforcement', text: 'Increasing thickness could reduce local stresses but add operating weight and fatigue-sensitive weld transitions.' },
              { term: 'Targeted load-path optimization', text: 'Refine pin bosses, clevis transitions, internal diaphragms and structural stiffness without unnecessary material additions.' },
              { term: 'Integrated structural and subsystem development', text: 'Evaluate cylinder interfaces, hose routing, sensor placement and harness protection alongside structural development.' },
            ],
          },
          {
            type: 'p',
            text: 'The selected approach combined targeted optimization, subsystem integration and closed-loop simulation and validation.',
          },
        ],
      },
      {
        heading: 'From analysis to engineering decisions',
        blocks: [
          {
            type: 'p',
            text: 'I began with free-body diagrams to establish external loads, hydraulic cylinder forces and pin reactions. Cylinder force was calculated using the pressure differential and effective piston areas:',
          },
          { type: 'formula', text: 'F = P₁A₁ − P₂A₂' },
          {
            type: 'p',
            text: 'The boom used Q345B structural steel, welded box-section construction and a 6 mm main wrapper. Using ANSYS, I evaluated static, fatigue and modal/dynamic response, focusing on mounting interfaces, internal transitions, weld-sensitive regions and combined bending and torsional loads.',
          },
          {
            type: 'p',
            text: 'DFMEA failure modes were translated into DVP&R test requirements, connecting engineering risks, simulation results and physical testing.',
          },
        ],
      },
      {
        heading: 'Closing the loop between FEA and physical testing',
        blocks: [
          {
            type: 'p',
            text: 'Physical validation incorporated strain gauges at critical locations, hydraulic pressure measurements, linkage-position measurements and synchronized data acquisition.',
          },
          { type: 'p', text: 'Discrepancies between predicted and measured strain prompted three refinements:' },
          {
            type: 'ul',
            items: [
              'Replaced an overly restrictive fixed boom-end boundary condition with a revolute joint permitting the appropriate rotational degree of freedom.',
              'Refined strain-gauge orientation and numerical strain extraction to improve consistency.',
              'Accounted for welding-induced residual stresses when evaluating prototype fabrication discrepancies.',
            ],
          },
          {
            type: 'p',
            text: 'These refinements established approximately 92% agreement between FEA predictions and strain measured during physical validation of the prototype boom and stick. Discrepancies were investigated systematically rather than resolved through arbitrary model adjustments.',
          },
        ],
      },
      {
        heading: 'Engineering evidence',
        blocks: [
          {
            type: 'defs',
            items: [
              { term: 'Structural architecture and load paths', text: 'Representative digging, lifting and off-axis loading conditions.' },
              { term: 'Finite element analysis', text: 'Stress, strain, fatigue-sensitive regions and dynamic response.' },
              { term: 'Instrumented prototype validation', text: 'Strain, pressure, linkage position and synchronized data acquisition during lifting, digging, impact and side-slope tests.' },
            ],
          },
          {
            type: 'figures',
            items: [
              {
                src: img('case-studies/mini-lift-test.webp'),
                alt: 'Instrumented 3.5-tonne excavator lifting a concrete block during a lift capacity test, with surveying unit, roof-mounted data acquisition enclosure and sensor routing labeled',
                caption: 'Prototype field testing. Personnel imagery edited for privacy.',
              },
            ],
          },
          {
            type: 'defs',
            items: [
              { term: 'Simulation-to-test correlation', text: 'Comparison at corresponding gauge locations following boundary-condition and instrumentation refinements.' },
            ],
          },
          {
            type: 'p',
            text: 'The supporting DVP&R workbook records strain-correlation checks and design countermeasures, including revised pin-boss transitions, saddle reinforcement, internal bulkheads and protected routing. It is used as a design reference only; the workbook and its raw values are not published here.',
          },
          {
            type: 'defs',
            items: [
              { term: 'Durability and subsystem integration', text: 'More than 1,000 repeated prototype loading cycles as part of structural durability evaluation, with inspections for cracking, permanent deformation and integration-related failures.' },
            ],
          },
          {
            type: 'figures',
            items: [
              {
                src: img('case-studies/mini-slope-test.webp'),
                alt: 'Instrumented 3.5-tonne excavator on a side slope during a stability test, with sensor and cable routing, canopy cable looms and data acquisition enclosure labeled',
                caption: 'Prototype field testing. Personnel imagery edited for privacy.',
              },
            ],
          },
        ],
      },
      {
        heading: 'The outcome',
        blocks: [
          {
            type: 'table',
            head: ['Engineering metric', 'Result'],
            rows: [
              ['FEA-to-measured strain agreement (prototype boom and stick)', 'Approximately 92%'],
              ['Prototype loading cycles (structural durability evaluation)', '1,000+'],
              ['Subsystem failures', '40% reduction'],
              ['Structural cracking during qualification', 'Zero observed'],
              ['Out-of-tolerance permanent deformation', 'Zero observed'],
            ],
          },
          {
            type: 'p',
            text: 'The structured development and validation approach improved confidence in structural performance, strengthened subsystem reliability and reduced late-stage engineering risk.',
          },
        ],
      },
    ],
    takeaway:
      'Structural validation is a continuous feedback mechanism connecting engineering assumptions, numerical analysis, manufacturing execution and actual machine behavior. The value of FEA is not a visually convincing stress contour; it is a predictive engineering model that supports reliable design decisions.',
  },
  {
    id: 'loading-auger-failure',
    title: 'Loading Auger Failure',
    subtitle: 'Solving a structural problem without redesigning the product',
    tags: [
      'Structural durability',
      'Fatigue failure analysis',
      'Manufacturing process improvement',
      'Supplier quality',
    ],
    highlights: [
      { value: '61%', label: 'reduction in reported loading auger failures' },
      { value: '63', label: 'augers investigated' },
      { value: 'Process', label: 'manufacturing-focused corrective action' },
    ],
    intro: {
      heading: 'The challenge',
      blocks: [
        {
          type: 'p',
          text: 'When a loading auger fails at 400 hours in the middle of harvest, it makes little difference to the customer whether the problem originated on a CAD drawing or at a welding station. The combine is still stopped in the field.',
        },
        {
          type: 'p',
          text: 'At John Deere, I investigated a recurring structural failure of the loading auger within the Harvest Module.',
        },
        {
          type: 'p',
          text: 'The auger transfers grain continuously from the boot into the grain tank. Its construction consists of a central rotating shaft and helical steel flighting connected through intermittent fillet welds.',
        },
        {
          type: 'p',
          text: 'Field failures occurred between approximately 400 and 800 operating hours, raising concerns about structural durability, manufacturing consistency and product reliability. The engineering challenge was to distinguish inadequate structural design from inconsistent manufacturing execution.',
        },
      ],
    },
    sections: [
      {
        heading: 'Following the evidence',
        blocks: [
          { type: 'p', text: 'The investigation covered 63 augers. A recurring failure pattern emerged:' },
          {
            type: 'ul',
            items: [
              'Cracks initiating at the flighting-to-shaft weld toe.',
              'Failures concentrated approximately 30–45 inches from the motor-connected end.',
              'Fracture characteristics consistent with cyclic fatigue.',
            ],
          },
          {
            type: 'p',
            text: 'Rather than immediately pursuing thicker sections, larger welds or revised geometry, we focused on establishing the physical failure mechanism through field-failure data, 3L5Y root-cause analysis, metallurgical examination and production-line bench testing.',
          },
        ],
      },
      {
        heading: 'Identifying the root cause',
        blocks: [
          {
            type: 'p',
            text: 'Metallurgical examination of failed joints and their heat-affected zones identified insufficient weld root penetration as the underlying manufacturing deficiency. Fatigue beach marks provided additional evidence of progressive crack propagation under repeated loading.',
          },
          {
            type: 'p',
            text: 'Insufficient penetration compromised the effective load-bearing weld section, increasing localized stresses and contributing to premature fatigue failure.',
          },
          {
            type: 'p',
            text: 'Production-line bench testing without grain reproduced the failure mechanism, providing further evidence that the manufacturing process was a critical contributor. The investigation shifted our focus from modifying geometry to improving welded-joint integrity and consistency.',
          },
        ],
      },
      {
        heading: 'Engineering decision: correct the process, not the geometry',
        blocks: [
          {
            type: 'p',
            text: 'A structural redesign could have introduced additional material, manufacturing complexity, tooling changes and validation requirements without eliminating the underlying welding defect.',
          },
          { type: 'p', text: 'Working with supplier and quality teams, we focused on:' },
          {
            type: 'ul',
            items: [
              'Strengthening weld-penetration and weld-depth controls.',
              'Revising welding standard operating procedures.',
              'Improving supplier quality audits.',
              'Establishing more consistent manufacturing-process verification.',
            ],
          },
          {
            type: 'p',
            text: 'The objective was to achieve the intended weld quality without unnecessary changes to the existing product architecture.',
          },
          {
            type: 'figures',
            items: [
              {
                src: img('case-studies/auger-build-inspection.webp'),
                alt: 'Raj Vartak inspecting a loading auger on a shop-floor bench, with an inset labeling the flighting, stitch weld and tube',
                caption: 'Inspecting a failed loading auger during the root-cause investigation at John Deere.',
              },
            ],
          },
        ],
      },
      {
        heading: 'The outcome',
        blocks: [
          {
            type: 'table',
            head: ['Engineering metric', 'Result'],
            rows: [['Reported loading auger failures following corrective action', '61% reduction']],
          },
          {
            type: 'p',
            text: 'I identified insufficient weld root penetration as the underlying manufacturing deficiency and recommended corrective actions that resulted in a 61% reduction in reported failures. The fix addressed the manufacturing process and avoided an unnecessary structural redesign.',
          },
        ],
      },
    ],
    takeaway:
      'Structural durability depends on the manufacturing process consistently reproducing the intended structural connection. The most effective engineering solution is not necessarily a stronger or heavier component. Sometimes, it is ensuring that the existing component is manufactured correctly.',
  },
]
