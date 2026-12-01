// Public records reconciled with publisher metadata; this does not alter the shared snapshot.
const conference = (id, title, year, authors, doi, pages, theme) => ({
  id, title, year, authors: authors.join(', '), kind: 'Conference proceeding', status: 'Published', theme,
  venue: `Construction Research Congress ${year}`, url: `https://doi.org/${doi}`, summary: '',
  bib: {booktitle: `Construction Research Congress ${year}`, publisher: 'American Society of Civil Engineers', pages, doi, authors, type: 'inproceedings'}
});
export const additionalPublications = [
  // Accepted (author-confirmed, proofs corrected Nov 2026); no DOI yet, so no citation export.
  {id:'hand-2026',title:'Severe Hand and Finger Injury Rates Across U.S. Construction Trades, 2015–2024',year:2026,authors:'A. Ovid, A. Albert, A. Alsharef, S. M. J. Uddin',kind:'Journal article',status:'Accepted',theme:'injury',venue:'American Journal of Industrial Medicine (accepted for publication)',url:'',summary:''},
  {id:'prompt-2026',title:'Prompt to Protection: A Comparative Study of Multimodal LLMs in Construction Hazard Recognition',year:2026,authors:'N. Chaudhary, S. M. J. Uddin, S. S. Chandra, A. Ovid, A. Albert',kind:'Journal article',status:'Published',theme:'trust',venue:'IEEE Access 14, 70565–70580',url:'https://doi.org/10.1109/ACCESS.2026.3691685',summary:'',bib:{journal:'IEEE Access',volume:'14',pages:'70565--70580',doi:'10.1109/ACCESS.2026.3691685',authors:['N. Chaudhary','S. M. J. Uddin','S. S. Chandra','A. Ovid','A. Albert']}},
  conference('detectors-2026','Evaluating Closed-Set and Open-Vocabulary Object Detectors in Real-Time Construction Environment',2026,['A. Ovid','A. Albert','G. Chen','A. Alsharef','S. M. J. Uddin'],'10.1061/9780784486962.084','868--877','trust'),
  conference('youtube-2026','YouTube versus ChatGPT: Evaluating Digital Tools for Improving Construction Hazard Prevention through Design (CHPtD)',2026,['N. Chaudhary','A. Ovid','M. Tamanna','S. M. J. Uddin','A. Albert'],'10.1061/9780784486993.118','1205--1215','trust'),
  conference('helmets-2026','Upgrading Head Protection: Supporting the Transition from Type I Hard Hats to Type II Safety Helmets',2026,['A. Ovid','A. Albert','S. D. Choi','M. Namian'],'10.1061/9780784486993.126','1289--1298','injury'),
  conference('bim-neural-2026','Application of Neural Networks in BIM and 3D Reconstruction: A Systematic and Scientometric Review',2026,['A. Ovid','A. Albert','S. M. J. Uddin','A. Alsharef','G. Chen'],'10.1061/9780784486979.041','428--438','digital'),
  conference('incident-classification-2026','Automated Classification of Construction Incident Reports: A Systematic Review and Evaluation of Models',2026,['A. Ovid','A. Albert','A. Alsharef','S. M. J. Uddin','G. Chen'],'10.1061/9780784486962.083','858--867','injury'),
  conference('robotics-review-2024','Applied AI and Robotics for Construction Operations—A Smart Review of the State of the Science',2024,['A. Ovid','A. Alsharef','S. M. J. Uddin','A. Albert'],'10.1061/9780784485262.093','913--923','robotics'),
  conference('challenges-2024','Biggest Challenges Facing the Construction Industry',2024,['A. Alsharef','A. Ovid','S. M. J. Uddin','A. Albert'],'10.1061/9780784485286.065','652--660','digital'),
  conference('fatigue-2024','Measuring Mental Fatigue in Construction: State of the Science and Future Opportunities',2024,['S. M. J. Uddin','N. Tabassum','A. Ovid','A. Alsharef','A. Albert'],'10.1061/9780784485293.069','688--698','injury'),
  conference('lessons-2024','Information Sources and Lessons Learned by Construction Organizations during the Early Months of the COVID-19 Pandemic in the US',2024,['A. Alsharef','S. M. J. Uddin','S. Banerjee','A. Ovid','A. Albert'],'10.1061/9780784485286.067','671--679','digital'),
  conference('workforce-2024','Workforce Challenges Posed by the COVID-19 Pandemic: YouTube as a Data Source',2024,['S. M. J. Uddin','M. Tamanna','A. Alsharef','A. Ovid','A. Albert'],'10.1061/9780784485293.018','170--179','digital')
];
