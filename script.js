'use strict';
const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
let savedTheme;
try { savedTheme = localStorage.getItem('maha-theme'); } catch (_) { /* Storage is optional. */ }
if (savedTheme === 'dark' || savedTheme === 'light') root.dataset.theme = savedTheme;
function updateThemeLabel() { themeButton.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} appearance`); }
updateThemeLabel();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('maha-theme', root.dataset.theme); } catch (_) { /* No storage required. */ }
  updateThemeLabel();
});
document.querySelector('#year').textContent = new Date().getFullYear();
const caseStudies = {
  validation: {
    label: 'EXCEL AUTOMATION · CONCENTRIX', title: 'A daily task, thoughtfully improved.',
    sections: [['The challenge', 'A sensitive daily validation process required matching employee records and gathering line-manager and approver details. Manual searches across long datasets made preparation time-consuming.'], ['My contribution', 'I developed an Excel lookup and macro tool to retrieve matching records, consolidate the relevant details and format one organised report for upper-management validation.'], ['The outcome', 'One colleague uses the tool once daily. Preparation and review fell from approximately 30 minutes to under 10 minutes, with human verification retained.'], ['What this demonstrates', 'Practical automation, record matching, reporting design and attention to the controls surrounding sensitive work. No internal employee data is displayed on this website.']]
  },
  inventory: {
    label: 'GOOGLE SHEETS · METRODEC', title: 'Better visibility across project sites.',
    sections: [['The challenge', 'Construction projects needed visibility of stock positions and coordination of material requisitions and deliveries across locations.'], ['My contribution', 'I designed and implemented a Google Sheets inventory system to bring stock information together across multiple projects.'], ['The outcome', 'The shared view made stock positions, material requisitions and delivery status easier to track across projects.']]
  },
  portfolio: {
    label: 'PERSONAL PROJECT · THIS WEBSITE', title: 'A professional profile for the open web.',
    sections: [['The purpose', 'Make my experience, practical work and professional background accessible to recruiters in one clear, responsive website.'], ['How it was developed', 'Built with AI assistance using HTML, CSS and JavaScript. I supplied the professional context and factual corrections, reviewed the writing and guided the design direction.'], ['Design and delivery', 'A restrained glass interface, responsive layout, keyboard-accessible case studies, light and dark appearances and a downloadable CV. Built as a static website suitable for free GitHub Pages hosting.'], ['A project in progress', 'This project brings together AI-assisted development, iterative design and careful content review. Future updates will add further examples of my analytical work.']]
  }
};
const dialog = document.querySelector('#project-dialog');
let previousFocus;
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const study = caseStudies[button.dataset.project];
    if (!study) return;
    previousFocus = button;
    document.querySelector('#dialog-label').textContent = study.label;
    document.querySelector('#dialog-title').textContent = study.title;
    const content = document.querySelector('#dialog-content');
    content.replaceChildren();
    study.sections.forEach(([heading, description]) => {
      const h = document.createElement('h3'); h.textContent = heading;
      const p = document.createElement('p'); p.textContent = description;
      content.append(h, p);
    });
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
});
function closeDialog() { dialog.close(); }
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
document.querySelector('.dialog-done').addEventListener('click', closeDialog);
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  previousFocus?.focus();
});

caseStudies.reporting = {
  label: 'EXCEL AUTOMATION · GLOBACOM', title: 'Giving recurring reports a better workflow.',
  sections: [['The context', 'In my Stock Controller role at Globacom, recurring reporting competed with customer-facing and operational responsibilities.'], ['My contribution', 'I used Excel macros to automate recurring reporting tasks.'], ['The result', 'Reporting time fell by over 58%, increasing the time available for customer service and daily operations. This is a separate improvement from the employee-validation tool I later developed at Concentrix.']]
};
caseStudies.campaign = {
  label: 'TECHNICAL INSIGHT · COMMERCIAL INITIATIVE', title: 'Turning a service problem into an opportunity.',
  sections: [['Recognising the pattern', 'A block of mobile numbers failed to register when customers entered the area, leaving their lines unable to access services. I identified the pattern and escalated it through the appropriate technical channels.'], ['After service restoration', 'I developed a targeted campaign using relevant products and services to reconnect with customers and turn a churn risk into a commercial opportunity.'], ['The result', 'The campaign generated over ₦1 million in sales against a ₦2 million state target. My contribution combined investigation, escalation and campaign development; the technical teams restored the network service.']]
};
// Independent filters: each control only affects cards in its own section.
document.querySelectorAll('.filter-bar').forEach(bar => {
  const section = bar.closest('section');
  if (!section) return;
  const items = [...section.querySelectorAll('[data-category]')];
  bar.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button || !bar.contains(button)) return;
    bar.querySelectorAll('[data-filter]').forEach(control => {
      const active = control === button;
      control.classList.toggle('active', active);
      control.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    items.forEach(item => {
      const visible = button.dataset.filter === 'all' || item.dataset.category.split(' ').includes(button.dataset.filter);
      item.hidden = !visible;
      if (visible) { count++; item.classList.remove('filter-enter'); void item.offsetWidth; item.classList.add('filter-enter'); }
    });
    const status = section.querySelector('.filter-status');
    if (status) status.textContent = `${count} items shown for ${button.textContent.trim()}.`;
  });
});
const expandRoles = document.querySelector('.expand-roles');
expandRoles?.addEventListener('click', () => {
  const open = expandRoles.getAttribute('aria-expanded') !== 'true';
  document.querySelectorAll('.job details').forEach(details => { details.open = open; });
  expandRoles.setAttribute('aria-expanded', String(open));
  expandRoles.textContent = open ? 'Collapse role details −' : 'Expand role details +';
});
const motionButton = document.querySelector('.motion-toggle');
let effectsPaused = false;
try { effectsPaused = localStorage.getItem('maha-motion') === 'paused'; } catch (_) {}
function setEffectsPaused(paused) {
  root.classList.toggle('effects-paused', paused);
  motionButton?.setAttribute('aria-pressed', String(paused));
  if (motionButton) motionButton.textContent = paused ? 'Resume visual effects' : 'Pause visual effects';
}
setEffectsPaused(effectsPaused);
motionButton?.addEventListener('click', () => {
  effectsPaused = !effectsPaused; setEffectsPaused(effectsPaused);
  try { localStorage.setItem('maha-motion', effectsPaused ? 'paused' : 'playing'); } catch (_) {}
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('arrived'); reveal.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.job, .project-card, .skill-panel, .education-row, .metric, .explore-card').forEach(card => reveal.observe(card));
}
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project-card, .explore-card, .metric, .intro').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (effectsPaused || reducedMotion.matches) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    });
  });
}
let scrollPending = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector('.reading-progress')?.style.setProperty('--progress', distance > 0 ? window.scrollY / distance : 0);
  document.querySelector('.topbar')?.classList.toggle('scrolled', window.scrollY > 25);
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
updateProgress();
