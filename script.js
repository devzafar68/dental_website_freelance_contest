// Navbar scroll effect
window.addEventListener('scroll', function() {
  var navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// Mobile menu
function toggleMenu() {
  var menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

// Accordion (pricing)
function toggleAccordion(btn) {
  var item = btn.parentElement;
  item.classList.toggle('open');
}

// FAQ accordion
function toggleFaq(btn) {
  var item = btn.parentElement;
  item.classList.toggle('open');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
