const revealTargets = document.querySelectorAll('.project, .about-copy, .services-list > div');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((target) => revealObserver.observe(target));

const style = document.createElement('style');
style.textContent = '.project,.about-copy,.services-list>div{opacity:0;transform:translateY(18px);transition:opacity .65s ease,transform .65s ease}.project.is-visible,.about-copy.is-visible,.services-list>div.is-visible{opacity:1;transform:translateY(0)}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important}.project,.about-copy,.services-list>div{opacity:1;transform:none}}';
document.head.append(style);
