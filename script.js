const filterGroup = document.querySelector('.filters');
const filterButtons = filterGroup.querySelectorAll('button');
const entries = document.querySelectorAll('.project-list .entry');
const projectStatus = document.getElementById('project-status');

filterGroup.hidden = false;
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let count = 0;
    entries.forEach((entry) => {
      entry.hidden = category !== 'all' && entry.dataset.area !== category;
      if (!entry.hidden) count += 1;
    });
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    projectStatus.textContent = count + ' projects shown.';
  });
});
