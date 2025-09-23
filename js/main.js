// ===== Typed.js =====
if (document.querySelector('.typed-text')) {
  new Typed('.typed-text', {
    strings: ["Developer", "Designer", "Freelancer"],
    typeSpeed: 100,
    backSpeed: 50,
    loop: true
  });
}

// ===== Navbar scroll background =====
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Smooth Scroll for Navbar Links =====
document.querySelectorAll('.navbar .nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href');
    const target = document.querySelector(targetID);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70, // adjust for navbar height
        behavior: 'smooth'
      });
    }
  });
});

// ===== Portfolio Filter =====
const filterButtons = document.querySelectorAll('.filter-btns button');
const portfolioItems = document.querySelectorAll('.portfolio-box');

if (filterButtons.length > 0 && portfolioItems.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      // Update button active state
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-dark');
        btn.classList.add('btn-outline-dark');
      });
      button.classList.remove('btn-outline-dark');
      button.classList.add('btn-dark');

      // Filter items
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.classList.contains(filter)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ===== Social Media Hover Effect =====
const socialIcons = document.querySelectorAll('.social-icons a, .overlay a');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.backgroundColor = '#000';
    icon.style.color = '#fff';
    icon.style.borderRadius = '50%';
    icon.style.padding = '6px';
  });
  icon.addEventListener('mouseleave', () => {
    icon.style.backgroundColor = '';
    icon.style.color = '';
    icon.style.padding = '';
    icon.style.borderRadius = '';
  });
});
