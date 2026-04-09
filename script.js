/**
 * EduNova - Core JavaScript
 * Handles State, Theme, Mock Data, and common utilities
 */

// --- Mock Data ---
const mockCourses = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    category: "Development",
    instructor: "John Doe",
    price: "$89.99",
    rating: 4.8,
    students: 12450,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    description: "Learn web development from scratch with HTML, CSS, JavaScript, and more.",
    lessons: [
      { id: 101, title: "Introduction to HTML", duration: "10:00" },
      { id: 102, title: "CSS Basics", duration: "15:30" },
      { id: 103, title: "JavaScript Fundamentals", duration: "25:00" }
    ]
  },
  {
    id: 2,
    title: "Advanced UI/UX Design",
    category: "Design",
    instructor: "Jane Smith",
    price: "$69.99",
    rating: 4.9,
    students: 8320,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
    description: "Master user interface and user experience design principles.",
    lessons: [
      { id: 201, title: "Color Theory", duration: "12:00" },
      { id: 202, title: "Typography", duration: "18:00" },
      { id: 203, title: "Wireframing in Figma", duration: "30:00" }
    ]
  },
  {
    id: 3,
    title: "Data Science A-Z",
    category: "Data Science",
    instructor: "Mike Johnson",
    price: "$99.99",
    rating: 4.7,
    students: 15600,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    description: "Learn Data Science step by step through real Analytics examples.",
    lessons: [
        { id: 301, title: "Python Basics", duration: "20:00" },
        { id: 302, title: "Pandas & NumPy", duration: "35:00" },
        { id: 303, title: "Machine Learning models", duration: "45:00" }
    ]
  }
];

// --- State Management ---
// Initialize localStorage if empty
if (!localStorage.getItem('edu_courses')) {
  localStorage.setItem('edu_courses', JSON.stringify(mockCourses));
}
if (!localStorage.getItem('edu_users')) {
  localStorage.setItem('edu_users', JSON.stringify([]));
}
if (!localStorage.getItem('edu_theme')) {
  localStorage.setItem('edu_theme', 'light');
}

// Utility to get/set data
const setStorage = (key, data) => localStorage.setItem(`edu_${key}`, JSON.stringify(data));
const getStorage = (key) => JSON.parse(localStorage.getItem(`edu_${key}`));

// --- Theme Management ---
function initTheme() {
  const theme = localStorage.getItem('edu_theme') || 'light';
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('edu_theme', isDark ? 'dark' : 'light');
}

// --- Auth Utilities ---
function getCurrentUser() {
  return getStorage('currentUser');
}

function logout() {
  localStorage.removeItem('edu_currentUser');
  window.location.href = 'login.html';
}

function checkAuth(requireAuth = true) {
  const user = getCurrentUser();
  if (requireAuth && !user) {
    window.location.href = 'login.html';
  } else if (!requireAuth && user) {
    window.location.href = 'dashboard.html';
  }
}

// --- DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  
  // Setup theme toggler if exists
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // Setup mobile menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Handle logout buttons
  const logoutBtns = document.querySelectorAll('.logout-btn');
  logoutBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  });

  // Update Navigation based on Auth State
  updateNavigation();
});

function updateNavigation() {
    const user = getCurrentUser();
    const guestLinks = document.querySelectorAll('.guest-only');
    const authLinks = document.querySelectorAll('.auth-only');
    const userNameDisplay = document.getElementById('userNameDisplay');

    if (user) {
        guestLinks.forEach(el => el.style.display = 'none');
        authLinks.forEach(el => el.style.display = 'block');
        if(userNameDisplay) userNameDisplay.textContent = user.name;
    } else {
        guestLinks.forEach(el => el.style.display = 'block');
        authLinks.forEach(el => el.style.display = 'none');
    }
}
