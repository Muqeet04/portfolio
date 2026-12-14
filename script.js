'use strict';
const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('[data-topic]')];
const result = document.querySelector('#result');
if (filters && projects.length && result) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const chosen = event.target.closest('button[data-filter]');
    if (!chosen) return;
    const filter = chosen.dataset.filter;
    let shown = 0;
    for (const project of projects) {
      const match = filter === 'all' || project.dataset.topic.split(' ').includes(filter);
      project.hidden = !match;
      if (match) shown++;
    }
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === chosen));
    }
    result.textContent = `${shown} of ${projects.length} projects shown.`;
  });
}
