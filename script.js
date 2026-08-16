// Small scroll-reveal effect
const items = document.querySelectorAll('.project, .timeline-item, .skill-grid > div');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, {threshold: .08});

items.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(18px)';
  item.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(item);
});
