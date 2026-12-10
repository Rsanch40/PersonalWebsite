document.querySelector('#year').textContent = new Date().getFullYear();
const targets = document.querySelectorAll('.project,.about-grid,.skill-row');
targets.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('show');observer.unobserve(entry.target);} }), {threshold:.12});
targets.forEach(el => observer.observe(el));
