const authors = 'Harlene J. Bautista, Timothy Rhine L. De Castro and Nica Estelle R. Desacola · De La Salle University–Dasmariñas'
// Append a volume here. Artwork is optional. Project links use gallery card IDs.
const studies = [
  {
    authors, name: 'SWAFROTECH', pdf: 'papers/SWAFROTECH.pdf', art: 'campus', paper: '#22211f', ink: '#fff6e6', accent: '#c1e31e',
    status: 'Accepted for journal publication',
    title: 'SWAFROTECH: An AI-Driven Campus Compliance and Violation Management System Using YOLOv11 with Risk-Based Scoring and Patrol Optimization',
    overview: 'Our thesis connects dress code checks at the campus gate with a web portal where officers review incidents, manage cases and plan patrols.',
    projects: [['dress-code','Dress Code Detection'],['swafo-portal','SWAFO Web Portal']],
    summary: [
      ['At the gate','Our YOLOv11s model detects 14 clothing categories. The system checks the day’s dress rules, and an officer must confirm each flag before it becomes a record.'],
      ['Across campus','Students can review their records, officers can log incidents and follow patrol routes, and directors can decide cases. A heatmap shows where incidents have occurred to help officers plan their rounds.'],
      ['Evaluation','On 8,989 test images containing 13,727 labeled instances, the clothing detector scored 0.89 mAP@50 and 0.83 F1. The thesis was accepted for publication in IJROMS with minor revisions.']
    ]
  },
  {
    authors, name: 'KuCognition', pdf: 'papers/KuCognition.pdf', art: 'nail', paper: '#ecdfcb', ink: '#191715',
    status: 'Mobile image classification',
    title: 'KuCognition: Nail Image Recognition for Early Disease Detection',
    overview: 'We studied how a phone camera could help people recognize visible nail changes. The app pairs an image classifier with a chatbot that explains the result in everyday language.',
    projects: [['kucognition','KuCognition app']],
    summary: [
      ['From photo to explanation','The Flutter app sends a nail photo to an EfficientNet-B3 model. It classifies visible patterns across eight categories, including pitting and bluish discoloration. A chatbot helps users understand the labels.'],
      ['Evaluation','The model achieved 90.76% accuracy and a macro F1 score of 0.9043 on the study’s test set. These numbers measure image classification on that dataset. They do not establish clinical diagnostic accuracy.']
    ]
  },
  {
    authors, name: 'SeptiClear', pdf: 'papers/SeptiClear.pdf', art: 'tank', paper: '#093646', ink: '#fff7df', accent: '#91ebea',
    status: 'Wastewater treatment simulation',
    title: 'SeptiClear: Simulating the Cleaning of Household Sewage — BOD Reduction from Septic Tanks to Treated Water',
    overview: 'How much longer should a treatment tank run when household sewage is more concentrated than usual? Our simulation works backward from a water quality target to estimate the extra time.',
    projects: [['septiclear','Treatment simulator']],
    summary: [
      ['Tracking pollution','Our Python model follows waste from household septic tanks through treatment. It tracks biochemical oxygen demand (BOD), a measure of how much oxygen microorganisms use as they break down organic matter.'],
      ['Testing a stronger load','For an incoming BOD of 8,000 mg/L, the simulated plug-flow tank needed 28.9 hours to reach the study’s 50 mg/L target. That was 4.9 hours longer than the baseline of 24 hours.'],
      ['Checking the model','The simulation reproduced Maynilad’s published reference values and passed 109 automated tests. The time estimate applies to the modeled scenario.']
    ]
  }
]
