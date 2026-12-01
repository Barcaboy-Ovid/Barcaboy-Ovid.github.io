// Public bibliography: published, DOI-registered records only (checked against the publisher records).
// To list a new paper once it is formally published, add one record below; every count on the site
// (homepage, library) is computed from this list. Accepted, submitted or in-preparation work is not
// listed here; it stays in the private academic CV.
const journal = (id, year, title, authors, journalName, volume, number, pages, doi, theme) =>
  ({ id, kind: 'journal', year, title, authors, venue: journalName, volume, number, pages, doi, theme });
const crc = (id, year, title, authors, doi, pages, theme) =>
  ({ id, kind: 'conference', year, title, authors, venue: `Construction Research Congress ${year}`, publisher: 'American Society of Civil Engineers', pages, doi, theme });

export const publications = [
  journal('head-2026', 2026, 'Prioritizing Severe Head Injury Prevention in U.S. Construction by Sector and Injury Pattern', ['Anto Ovid', 'Alex Albert', 'Abdullah Alsharef'], 'Buildings', '16', '20', '4137', '10.3390/buildings16204137', 'injury'),
  journal('prompt-2026', 2026, 'Prompt to Protection: A Comparative Study of Multimodal LLMs in Construction Hazard Recognition', ['N. Chaudhary', 'S. M. J. Uddin', 'S. S. Chandra', 'A. Ovid', 'A. Albert'], 'IEEE Access', '14', '', '70565–70580', '10.1109/ACCESS.2026.3691685', 'trust'),
  journal('meet-2025', 2025, 'Meet2Mitigate: An LLM-Powered Framework for Real-Time Issue Identification and Mitigation from Construction Meeting Discourse', ['G. Chen', 'A. Alsharef', 'A. Ovid', 'A. Albert', 'E. Jaselskis'], 'Advanced Engineering Informatics', '64', '', '103068', '10.1016/j.aei.2024.103068', 'digital'),
  journal('education-2024', 2024, 'ChatGPT as an Educational Resource for Civil Engineering Students', ['S. M. J. Uddin', 'A. Albert', 'M. Tamanna', 'A. Ovid', 'A. Alsharef'], 'Computer Applications in Engineering Education', '32', '4', 'e22747', '10.1002/cae.22747', 'trust'),
  journal('hazard-2023', 2023, 'Leveraging ChatGPT to Aid Construction Hazard Recognition and Support Safety Education and Training', ['S. M. J. Uddin', 'A. Albert', 'A. Ovid', 'A. Alsharef'], 'Sustainability', '15', '9', '7121', '10.3390/su15097121', 'trust'),
  crc('detectors-2026', 2026, 'Evaluating Closed-Set and Open-Vocabulary Object Detectors in Real-Time Construction Environment', ['A. Ovid', 'A. Albert', 'G. Chen', 'A. Alsharef', 'S. M. J. Uddin'], '10.1061/9780784486962.084', '868–877', 'trust'),
  crc('youtube-2026', 2026, 'YouTube versus ChatGPT: Evaluating Digital Tools for Improving Construction Hazard Prevention through Design (CHPtD)', ['N. Chaudhary', 'A. Ovid', 'M. Tamanna', 'S. M. J. Uddin', 'A. Albert'], '10.1061/9780784486993.118', '1205–1215', 'trust'),
  crc('helmets-2026', 2026, 'Upgrading Head Protection: Supporting the Transition from Type I Hard Hats to Type II Safety Helmets', ['A. Ovid', 'A. Albert', 'S. D. Choi', 'M. Namian'], '10.1061/9780784486993.126', '1289–1298', 'injury'),
  crc('bim-neural-2026', 2026, 'Application of Neural Networks in BIM and 3D Reconstruction: A Systematic and Scientometric Review', ['A. Ovid', 'A. Albert', 'S. M. J. Uddin', 'A. Alsharef', 'G. Chen'], '10.1061/9780784486979.041', '428–438', 'digital'),
  crc('incident-classification-2026', 2026, 'Automated Classification of Construction Incident Reports: A Systematic Review and Evaluation of Models', ['A. Ovid', 'A. Albert', 'A. Alsharef', 'S. M. J. Uddin', 'G. Chen'], '10.1061/9780784486962.083', '858–867', 'injury'),
  crc('robotics-review-2024', 2024, 'Applied AI and Robotics for Construction Operations—A Smart Review of the State of the Science', ['A. Ovid', 'A. Alsharef', 'S. M. J. Uddin', 'A. Albert'], '10.1061/9780784485262.093', '913–923', 'robotics'),
  crc('challenges-2024', 2024, 'Biggest Challenges Facing the Construction Industry', ['A. Alsharef', 'A. Ovid', 'S. M. J. Uddin', 'A. Albert'], '10.1061/9780784485286.065', '652–660', 'digital'),
  crc('fatigue-2024', 2024, 'Measuring Mental Fatigue in Construction: State of the Science and Future Opportunities', ['S. M. J. Uddin', 'N. Tabassum', 'A. Ovid', 'A. Alsharef', 'A. Albert'], '10.1061/9780784485293.069', '688–698', 'injury'),
  crc('lessons-2024', 2024, 'Information Sources and Lessons Learned by Construction Organizations during the Early Months of the COVID-19 Pandemic in the US', ['A. Alsharef', 'S. M. J. Uddin', 'S. Banerjee', 'A. Ovid', 'A. Albert'], '10.1061/9780784485286.067', '671–679', 'digital'),
  crc('workforce-2024', 2024, 'Workforce Challenges Posed by the COVID-19 Pandemic: YouTube as a Data Source', ['S. M. J. Uddin', 'M. Tamanna', 'A. Alsharef', 'A. Ovid', 'A. Albert'], '10.1061/9780784485293.018', '170–179', 'digital'),
];

export const themes = [
  { key: 'injury', name: 'Injury analytics' },
  { key: 'trust', name: 'AI for hazard recognition' },
  { key: 'robotics', name: 'Robotics' },
  { key: 'digital', name: 'Digital construction' },
];

const byYear = (a, b) => b.year - a.year;
export const journalArticles = publications.filter((p) => p.kind === 'journal').sort(byYear);
export const conferencePapers = publications.filter((p) => p.kind === 'conference').sort(byYear);
export const counts = { total: publications.length, journal: journalArticles.length, conference: conferencePapers.length };

export const isMe = (name) => /^(Anto|A\.) Ovid$/.test(name);
export const venueLine = (p) => p.kind === 'journal'
  ? `${p.venue} ${p.volume}${p.number ? `(${p.number})` : ''}, ${p.pages}`
  : `${p.venue}, pp. ${p.pages}. ${p.publisher}`;
export const citation = (p) => `${p.authors.join(', ')} (${p.year}). ${p.title}. ${venueLine(p)}. https://doi.org/${p.doi}`;
export function bibtex(p) {
  const pages = p.pages.replace('–', '--');
  const venue = p.kind === 'journal'
    ? `  journal = {${p.venue}},\n  volume = {${p.volume}},\n${p.number ? `  number = {${p.number}},\n` : ''}`
    : `  booktitle = {${p.venue}},\n  publisher = {${p.publisher}},\n`;
  return `@${p.kind === 'journal' ? 'article' : 'inproceedings'}{${p.id.replaceAll('-', '_')},\n  author = {${p.authors.join(' and ')}},\n  title = {${p.title}},\n${venue}  year = {${p.year}},\n  pages = {${pages}},\n  doi = {${p.doi}},\n  url = {https://doi.org/${p.doi}}\n}`;
}
