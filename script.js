'use strict';

const citations = {
  geOncologyAdverseEvents: `@article{geOncologyAdverseEvents,
  title = {{AI}-assisted Longitudinal Adverse Event Documentation Workflow in Oncology Clinical Trials},
  author = {Ge, Yao and Gulley, James L. and Floudas, Charalampos S. and Lu, Zhiyong},
  journal = {Journal of the American Medical Informatics Association},
  note = {Accepted for publication}
}`,
  ge2026dynamic: `@article{ge2026dynamic,
  title = {Improving few-shot named entity recognition for large language models using structured dynamic prompting with retrieval augmented generation},
  author = {Ge, Yao and Guo, Y. and Das, S. and Sarker, Abeed},
  journal = {npj Artificial Intelligence},
  year = {2026},
  volume = {2},
  pages = {39},
  doi = {10.1038/s44387-025-00062-2}
}`,
  das2025twolayer: `@article{das2025twolayer,
  title = {Two-Layer Retrieval-Augmented Generation Framework for Low-Resource Medical Question Answering Using {Reddit} Data: Proof-of-Concept Study},
  author = {Das, S. and Ge, Yao and Guo, Y. and Rajwal, S. and Hairston, J. and Powell, J. and Walker, D. and Peddireddy, S. and Lakamana, S. and Bozkurt, S. and Reyna, M. and Sameni, R. and Xiao, Y. and Kim, S. and Chandler, R. and Hernandez, N. and Mowery, D. and Wightman, R. and Love, J. and Spadaro, A. and Perrone, J. and Sarker, Abeed},
  journal = {Journal of Medical Internet Research},
  year = {2025},
  volume = {27},
  pages = {e66220},
  doi = {10.2196/66220},
  note = {S. Das and Y. Ge contributed equally as co-first authors}
}`,
  ge2025hilgen: `@misc{ge2025hilgen,
  title = {{HILGEN}: Hierarchically-informed data generation for biomedical {NER} using knowledgebases and large language models},
  author = {Ge, Yao and Guo, Y. and Das, S. and Rajwal, S. and Bozkurt, S. and Sarker, Abeed},
  year = {2025},
  eprint = {2503.04930},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2503.04930},
  note = {Preprint}
}`,
  ge2024augmentation: `@inproceedings{ge2024augmentation,
  title = {Data augmentation with nearest neighbor classifier for few-shot named entity recognition},
  author = {Ge, Yao and Al-Garadi, M. A. and Sarker, Abeed},
  booktitle = {{MEDINFO} 2023 -- The Future Is Accessible},
  series = {Studies in Health Technology and Informatics},
  year = {2024},
  volume = {310},
  pages = {690--694},
  doi = {10.3233/SHTI231053}
}`,
  ge2024reddit: `@misc{ge2024reddit,
  title = {{Reddit-Impacts}: A named entity recognition dataset for analyzing clinical and social effects of substance use derived from social media},
  author = {Ge, Yao and Das, S. and O'Connor, K. and Al-Garadi, M. A. and Gonzalez-Hernandez, G. and Sarker, Abeed},
  year = {2024},
  eprint = {2405.06145},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2405.06145},
  note = {Preprint}
}`,
  ge2023review: `@article{ge2023review,
  title = {Few-shot learning for medical text: A review of advances, trends, and opportunities},
  author = {Ge, Yao and Guo, Y. and Das, S. and Al-Garadi, M. A. and Sarker, Abeed},
  journal = {Journal of Biomedical Informatics},
  year = {2023},
  volume = {144},
  pages = {104458},
  doi = {10.1016/j.jbi.2023.104458}
}`,
  ge2022comparison: `@inproceedings{ge2022comparison,
  title = {A comparison of few-shot and traditional named entity recognition models for medical text},
  author = {Ge, Yao and Guo, Y. and Yang, Y. C. and Al-Garadi, M. A. and Sarker, Abeed},
  booktitle = {2022 {IEEE} 10th International Conference on Healthcare Informatics ({ICHI})},
  year = {2022},
  pages = {84--89},
  doi = {10.1109/ICHI54592.2022.00024}
}`,
  sarker2021longcovid: `@article{sarker2021longcovid,
  title = {Mining long-{COVID} symptoms from {Reddit}: Characterizing post-{COVID} syndrome from patient reports},
  author = {Sarker, Abeed and Ge, Yao},
  journal = {{JAMIA} Open},
  year = {2021},
  volume = {4},
  number = {3},
  pages = {ooab075},
  doi = {10.1093/jamiaopen/ooab075}
}`
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-nav');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-wrap')) closeMenu();
});
window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

const publicationRows = [...document.querySelectorAll('.publication')];
const filterButtons = [...document.querySelectorAll('.filter')];
document.querySelector('.publication-toolbar').hidden = false;

function filterPublications(filter) {
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  publicationRows.forEach(row => {
    row.hidden = filter !== 'all' && row.dataset.type !== filter;
    if (!row.hidden) count++;
  });
  document.querySelector('.publication-count').textContent = `${count} ${count === 1 ? 'work' : 'works'}`;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => filterPublications(button.dataset.filter));
});
filterPublications('all');

// Reveal the linked paper before the browser scrolls to it.
document.querySelectorAll('.research-detail a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target && target.hidden) filterPublications('all');
  });
});

publicationRows.forEach(row => {
  const citation = citations[row.dataset.cite];
  const toggle = row.querySelector('.cite-toggle');
  const panel = row.querySelector('.citation-panel');
  if (!citation || !toggle || !panel) return;
  const pre = document.createElement('pre');
  pre.textContent = citation;
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy-citation';
  copy.textContent = 'Copy citation';
  copy.setAttribute('aria-live', 'polite');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation);
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected — copy with Ctrl/Cmd+C';
    }
    window.setTimeout(() => { copy.textContent = 'Copy citation'; }, 3500);
  });
  panel.append(pre, copy);
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  });
});

if ('IntersectionObserver' in window) {
  const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    if (!visible.length) return;
    visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    const activeId = visible[0].target.id;
    sectionLinks.forEach(link => {
      if (link.getAttribute('href') === `#${activeId}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-90px 0px -45% 0px', threshold: [0, 0.15, 0.4] });
  sectionLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) observer.observe(section);
  });
}
