export type ProjectIcon = 'sparkles' | 'leaf' | 'chart' | 'message';

export type Project = {
  title: string;
  badge: string;
  icon: ProjectIcon;
  description: string;
  stack: string[];
  /**
   * Sample entries are visible placeholders that keep the layout complete
   * while real projects are being built. Replace them with real work and set
   * `sample: false` before sharing the portfolio widely.
   */
  sample: boolean;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: 'NotePilot',
    badge: 'Sample · AI',
    icon: 'sparkles',
    description:
      'A study assistant that answers questions from your own lecture notes and PDFs, showing the exact source behind every answer.',
    stack: ['Python', 'RAG', 'Streamlit'],
    sample: true,
  },
  {
    title: 'LeafLens',
    badge: 'Sample · CV',
    icon: 'leaf',
    description:
      'A computer-vision tool that spots crop leaf diseases from a single photo and explains each prediction in plain language.',
    stack: ['PyTorch', 'FastAPI', 'React'],
    sample: true,
  },
  {
    title: 'TransitCast',
    badge: 'Sample · Data',
    icon: 'chart',
    description:
      'A forecasting dashboard that turns public transport CSVs into bus-delay predictions with confidence ranges you can actually read.',
    stack: ['Pandas', 'scikit-learn', 'Plotly'],
    sample: true,
  },
  {
    title: 'ReviewRadar',
    badge: 'Sample · NLP',
    icon: 'message',
    description:
      'An NLP dashboard that clusters customer reviews into themes and surfaces the complaints that show up most often.',
    stack: ['Python', 'NLP', 'Streamlit'],
    sample: true,
  },
];
