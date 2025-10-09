// 🌀 Right banner scroll effect
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const banner = document.querySelector('.banner-content');
  
  const scrollHeight = document.body.scrollHeight;
  const windowHeight = window.innerHeight;
  const maxScroll = scrollHeight - windowHeight;

  if (maxScroll>0) {
    const scrollPercent = scrollTop / maxScroll;
    
    const contentHeight = banner.scrollHeight;

    const scrollRange = contentHeight - windowHeight;
    const translateY = -(scrollPercent * scrollRange);

    // Apply the translation
    banner.style.transform = `translateY(${translateY}px)`;
  }
});

// 🍔 Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-menu .list li a');

const toggleMenu = () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  
  // Toggle aria-expanded for accessibility
  const isExpanded = hamburger.classList.contains('active');
  hamburger.setAttribute('aria-expanded', isExpanded);
};

hamburger.addEventListener('click', toggleMenu);

// Close menu on link click (important for mobile UX)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});