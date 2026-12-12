export type ResearchCategory = 'Speech AI' | 'Health AI' | 'Systems & ML';

export interface ResearchPaper {
  slug: string;
  title: string;
  shortTitle: string;
  status: string;
  category: ResearchCategory;
  badgeText: string;
  homeCtaLabel: string;
  date: string;
  authors: string[];
  abstract: string;
  keyContributions: string[];
  tags: string[];
  pdfUrl: string;
  externalUrl?: string;
  codeUrl?: string;
  bibtex: string;
  apaCitation: string;
}

export const researchPapers: ResearchPaper[] = [
  {
    slug: 'dual-parent-voice-synthesis-aac',
    title:
      'Controllable Dual-Parent Voice Synthesis and Developmental Pediatric Acoustic Adaptation for Augmentative and Alternative Communication',
    shortTitle: 'Dual-Parent Voice Synthesis & Pediatric AAC',
    status: 'Research Preprint',
    category: 'Speech AI',
    badgeText: 'RESEARCH PREPRINT • SPEECH AI',
    homeCtaLabel: 'Read Preprint →',
    date: '2026',
    authors: ['Pradeep Prabhu Bellikoth Ramesh'],
    abstract:
      'Augmentative and Alternative Communication (AAC) devices frequently rely on generic adult or robotic synthetic voices that fail to reflect a child’s familial identity or developmental vocal characteristics. This work introduces a controllable dual-parent voice synthesis framework that interpolates speaker embeddings from both parents and applies developmental pediatric acoustic adaptation—modulating fundamental frequency (F0), vocal tract length normalization (VTLN), and formant scaling—to generate natural, age-appropriate, identity-preserving pediatric voices for non-speaking and minimally speaking children.',
    keyContributions: [
      'Formulates a controllable latent speaker-embedding interpolation method blending maternal and paternal vocal timbre with fine-grained weighting.',
      'Introduces a developmental pediatric acoustic adaptation module that models age-dependent pitch trajectories and formant spacing.',
      'Designs a low-latency inference architecture suitable for edge-deployed AAC tablets and real-time communicative responsiveness.',
      'Establishes a human-centered evaluation protocol balancing acoustic naturalness, perceived familial resemblance, and intelligibility.',
    ],
    tags: ['Voice Synthesis', 'Pediatric Acoustics', 'AAC Systems', 'Audio ML'],
    pdfUrl: './papers/dual-parent-voice-synthesis-aac.pdf',
    externalUrl: undefined,
    codeUrl: undefined,
    bibtex: `@misc{bellikothramesh2026dualparent,
  title  = {Controllable Dual-Parent Voice Synthesis and Developmental Pediatric Acoustic Adaptation for Augmentative and Alternative Communication},
  author = {Bellikoth Ramesh, Pradeep Prabhu},
  year   = {2026},
  note   = {Research Preprint}
}`,
    apaCitation:
      'Bellikoth Ramesh, P. P. (2026). Controllable Dual-Parent Voice Synthesis and Developmental Pediatric Acoustic Adaptation for Augmentative and Alternative Communication [Preprint].',
  },
  {
    slug: 'mining-the-plate-neuro-nutritional-forecaster',
    title:
      'Mining the Plate: A Conceptual Framework for a Precision Neuro-Nutritional Behavioural Forecaster for Neurodivergent Children',
    shortTitle: 'Mining the Plate: Neuro-Nutritional Forecaster',
    status: 'Conceptual Framework',
    category: 'Health AI',
    badgeText: 'CONCEPTUAL FRAMEWORK • HEALTH AI',
    homeCtaLabel: 'View Paper →',
    date: '2026',
    authors: ['Pradeep Prabhu Bellikoth Ramesh'],
    abstract:
      'Caregivers and clinicians supporting neurodivergent children often observe intricate, delayed correlations between dietary intake, gut-brain physiological signals, sleep quality, and behavioral or sensory regulation outcomes. "Mining the Plate" proposes a privacy-preserving, multimodal precision neuro-nutritional forecasting framework that combines structured meal logging, temporal pattern mining, and interpretable sequence modeling to surface personalized nutritional triggers and forecast behavioral vulnerability windows for proactive caregiver support.',
    keyContributions: [
      'Defines an end-to-end multimodal data schema linking nutritional composition, meal timing, sleep telemetry, and caregiver-logged behavioral observations.',
      'Proposes a lag-aware temporal forecasting pipeline capable of capturing delayed dietary-to-behavioral response windows across multi-day horizons.',
      'Prioritizes explainability and caregiver trust via counterfactual nutritional attribution rather than opaque black-box risk scores.',
      'Outlines ethical, privacy-first, and human-in-the-loop guardrails tailored for pediatric neurodiversity applications.',
    ],
    tags: [
      'Predictive Modeling',
      'Behavioral AI',
      'Precision Nutrition',
      'Neurodiversity',
    ],
    pdfUrl: './papers/mining-the-plate-neuro-nutritional-forecaster.pdf',
    externalUrl: undefined,
    codeUrl: undefined,
    bibtex: `@misc{bellikothramesh2026miningplate,
  title  = {Mining the Plate: A Conceptual Framework for a Precision Neuro-Nutritional Behavioural Forecaster for Neurodivergent Children},
  author = {Bellikoth Ramesh, Pradeep Prabhu},
  year   = {2026},
  note   = {Conceptual Framework Preprint}
}`,
    apaCitation:
      'Bellikoth Ramesh, P. P. (2026). Mining the Plate: A Conceptual Framework for a Precision Neuro-Nutritional Behavioural Forecaster for Neurodivergent Children [Conceptual Framework].',
  },

  /* =========================================================================
   * ADD NEW PAPER HERE
   * -------------------------------------------------------------------------
   * 1. Drop the PDF file into `public/papers/<your-slug>.pdf`
   * 2. Copy and uncomment the template below, filling in your paper details.
   * =========================================================================
  {
    slug: 'your-paper-slug',
    title: 'Full Paper Title Goes Here',
    shortTitle: 'Short Card Title',
    status: 'Conference Paper', // e.g., 'Research Preprint', 'Journal Article', 'Workshop Paper'
    category: 'Systems & ML', // 'Speech AI' | 'Health AI' | 'Systems & ML'
    badgeText: 'CONFERENCE PAPER • SYSTEMS & ML',
    homeCtaLabel: 'Read Paper →',
    date: '2027',
    authors: ['Pradeep Prabhu Bellikoth Ramesh', 'Co-Author Name'],
    abstract: 'Concise 1-paragraph summary of the problem, method, and key results.',
    keyContributions: [
      'First key contribution or technical finding.',
      'Second key contribution or evaluation highlight.',
    ],
    tags: ['Distributed Systems', 'Kubernetes', 'MLOps'],
    pdfUrl: './papers/your-paper-slug.pdf',
    externalUrl: 'https://arxiv.org/abs/xxxx.xxxxx',
    codeUrl: 'https://github.com/pradeepprabhu/your-repo',
    bibtex: `@inproceedings{bellikothramesh2027slug,
  title     = {Full Paper Title Goes Here},
  author    = {Bellikoth Ramesh, Pradeep Prabhu},
  year      = {2027},
  booktitle = {Venue Name}
}`,
    apaCitation:
      'Bellikoth Ramesh, P. P. (2027). Full Paper Title Goes Here. Venue Name.',
  },
  */
];

export function getPaperBySlug(slug: string): ResearchPaper | undefined {
  return researchPapers.find((paper) => paper.slug === slug);
}
