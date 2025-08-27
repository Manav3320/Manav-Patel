// Select all cards
const cards = document.querySelectorAll('.card');

// Add hover effect
cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.backgroundColor = '#007bff';
    card.style.color = 'white';
    card.style.transform = 'scale(1.05)';
    card.style.transition = '0.3s';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.backgroundColor = 'white';
    card.style.color = '#333';
    card.style.transform = 'scale(1)';
    card.style.transition = '0.3s';
  });
});

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('header nav a');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});


// Select all cards
const skillCards = document.querySelectorAll('.skills .card');

// Check when card is in viewport
function revealCards() {
  skillCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50) {
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
      card.style.transition = 'all 0.6s ease';
    }
  });
}

// Trigger on scroll
window.addEventListener('scroll', revealCards);

// Initial call
revealCards();

// Select all project cards
const projectCards = document.querySelectorAll('.projects .card');

// Function to reveal cards on scroll
function revealProjects() {
  projectCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50) {
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
      card.style.transition = 'all 0.6s ease';
    }
  });
}

// Trigger on scroll
window.addEventListener('scroll', revealProjects);

// Initial call
revealProjects();
