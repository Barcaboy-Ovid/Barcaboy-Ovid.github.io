// Bibliographic fields cross-checked against the published records; submitted topics intentionally have no citation export.
export const bibliographic = {
 'head-2026': {journal:'Buildings',volume:'16',number:'20',pages:'4137',doi:'10.3390/buildings16204137',authors:['Anto Ovid','Alex Albert','Abdullah Alsharef']},
 'meet-2025': {journal:'Advanced Engineering Informatics',volume:'64',pages:'103068',doi:'10.1016/j.aei.2024.103068',authors:['G. Chen','A. Alsharef','A. Ovid','A. Albert','E. Jaselskis']},
 'education-2024': {journal:'Computer Applications in Engineering Education',volume:'32',number:'4',pages:'e22747',doi:'10.1002/cae.22747',authors:['S. M. J. Uddin','A. Albert','M. Tamanna','A. Ovid','A. Alsharef']},
 'hazard-2023': {journal:'Sustainability',volume:'15',number:'9',pages:'7121',doi:'10.3390/su15097121',authors:['S. M. J. Uddin','A. Albert','A. Ovid','A. Alsharef']}
};
export function citation(p,b){const venue=b.booktitle ? `${b.booktitle}, ${b.pages.replace('--','–')}. ${b.publisher}` : `${b.journal}, ${b.volume}${b.number?`(${b.number})`:''}, ${b.pages.replace('--','–')}`;return `${b.authors.join(', ')} (${p.year}). ${p.title}. ${venue}. https://doi.org/${b.doi}`;}
export function bibtex(p,b){const venue=b.booktitle ? `  booktitle = {${b.booktitle}},\n  publisher = {${b.publisher}},\n` : `  journal = {${b.journal}},\n  volume = {${b.volume}},\n${b.number?`  number = {${b.number}},\n`:''}`;return `@${b.type || 'article'}{${p.id.replaceAll('-','_')},\n  author = {${b.authors.join(' and ')}},\n  title = {${p.title}},\n${venue}  year = {${p.year}},\n  pages = {${b.pages}},\n  doi = {${b.doi}},\n  url = {https://doi.org/${b.doi}}\n}`;}
