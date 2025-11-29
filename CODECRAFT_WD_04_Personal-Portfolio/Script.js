// Mobile Menu Toggle
document.getElementById('menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-lg', 'py-4');
  } else {
    navbar.classList.remove('shadow-lg', 'py-4');
  }

  // Scroll to top button
  const scrollBtn = document.getElementById('scroll-to-top');
  if (window.scrollY > 500) {
    scrollBtn.classList.remove('opacity-0', 'invisible');
    scrollBtn.classList.add('opacity-100', 'visible');
  } else {
    scrollBtn.classList.add('opacity-0', 'invisible');
    scrollBtn.classList.remove('opacity-100', 'visible');
  }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
    if (document.getElementById('mobile-menu').classList.contains('hidden') === false) {
      document.getElementById('mobile-menu').classList.add('hidden');
    }
  });
});

// Scroll to Top
document.getElementById('scroll-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Typing Effect
function typeWriter(element, texts, speed = 100) {
  let i = 0, txtIndex = 0, isDeleting = false;
  function type() {
    const current = texts[txtIndex];
    if (isDeleting) {
      element.innerHTML = current.substring(0, i - 1);
      i--;
    } else {
      element.innerHTML = current.substring(0, i + 1);
      i++;
    }

    if (!isDeleting && i === current.length) {
      isDeleting = true;
      speed = 1500;
    } else if (isDeleting && i === 0) {
      isDeleting = false;
      txtIndex = (txtIndex + 1) % texts.length;
      speed = 100;
    } else if (isDeleting) {
      speed = 50;
    }

    setTimeout(type, speed);
  }
  type();
}

document.addEventListener('DOMContentLoaded', () => {
  typeWriter(document.getElementById('typing-name'), ['Tayyab Zaman'], 150);
  typeWriter(document.getElementById('typing-role'), [
    'Frontend Developer',
    'React Enthusiast',
    'UI/UX Lover',
    'Web Creator'
  ], 100);

  // Fade In on Scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
  e.target.reset();
});