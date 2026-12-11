const nav = document.querySelector('.main-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main > section[id]')];

function setActiveLink(sectionId) {
  // The Jelajahi cards are part of the Beranda area in the navbar.
  if (sectionId === 'jelajahi') sectionId = 'beranda';
  let activeLink = null;
  navLinks.forEach((link) => {
    const active = link.hash === `#${sectionId}`;
    link.classList.toggle('is-active', active);
    if (active) activeLink = link;
  });

  // Keep the selected menu item visible when the navbar itself is scrolled.
  if (activeLink && nav.scrollWidth > nav.clientWidth) {
    const left = activeLink.offsetLeft - nav.offsetLeft;
    nav.scrollTo({ left: Math.max(0, left - nav.clientWidth / 2 + activeLink.clientWidth / 2), behavior: 'smooth' });
  }
}

const observer = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActiveLink(visible.target.id);
}, {
  root: null,
  rootMargin: '-22% 0px -62% 0px',
  threshold: [0, 0.1, 0.25, 0.5]
});

sections.forEach((section) => observer.observe(section));

navLinks.forEach((link) => {
  link.addEventListener('click', () => setActiveLink(link.hash.slice(1)));
});

// Allow the brand logo to return to the top and activate Beranda.
document.querySelector('.brand').addEventListener('click', () => setActiveLink('beranda'));
