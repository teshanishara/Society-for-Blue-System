/* ==========================================================================
   SOCIETY FOR BLUE SYSTEMS - SITE INTERACTIVITY LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize general site features
  initHeaderScroll();
  initMobileMenu();
  initBubbles();
  initAccordion();
  initStatsCounter();
  initDepthWidget();
  initMultiStepForm();
});

/* --- Header Scroll Effect --- */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --- Mobile Navigation Toggle --- */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('nav-menu');
  
  if (!toggle || !menu) return;
  
  toggle.addEventListener('click', () => {
    const isVisible = menu.style.display === 'flex';
    if (isVisible) {
      menu.style.display = 'none';
      toggle.style.transform = 'rotate(0deg)';
    } else {
      menu.style.display = 'flex';
      menu.style.flexDirection = 'column';
      menu.style.position = 'absolute';
      menu.style.top = '80px';
      menu.style.left = '0';
      menu.style.width = '100%';
      menu.style.background = 'rgba(8, 27, 51, 0.98)';
      menu.style.padding = '2rem';
      menu.style.gap = '1.5rem';
      menu.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
      toggle.style.transform = 'rotate(90deg)';
    }
  });

  // Close mobile menu on link clicks
  const links = menu.querySelectorAll('.nav-link, .btn');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        menu.style.display = 'none';
        toggle.style.transform = 'rotate(0deg)';
      }
    });
  });
}

/* --- Floating Background Bubbles --- */
function initBubbles() {
  const container = document.getElementById('bubble-container');
  if (!container) return;

  const bubbleCount = 15;
  for (let i = 0; i < bubbleCount; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    
    // Randomize dimensions, offsets, speeds
    const size = Math.random() * 40 + 10;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}vw`;
    
    const duration = Math.random() * 10 + 10;
    bubble.style.animationDuration = `${duration}s`;
    
    const delay = Math.random() * 8;
    bubble.style.animationDelay = `${delay}s`;

    container.appendChild(bubble);
  }
}

/* --- FAQ Accordion Layout --- */
function toggleAccordion(headerElement) {
  const item = headerElement.parentElement;
  const content = item.querySelector('.accordion-content');
  const icon = item.querySelector('.accordion-icon');
  
  const isActive = item.classList.contains('active');
  
  // Close all siblings
  const allItems = document.querySelectorAll('.accordion-item');
  allItems.forEach(currItem => {
    currItem.classList.remove('active');
    const currContent = currItem.querySelector('.accordion-content');
    if (currContent) currContent.style.maxHeight = null;
    const currIcon = currItem.querySelector('.accordion-icon');
    if (currIcon) currIcon.textContent = '+';
  });

  if (!isActive) {
    item.classList.add('active');
    content.style.maxHeight = content.scrollHeight + "px";
    icon.textContent = '−';
  }
}

// Fallback initialization for index inline events
function initAccordion() {
  // Ensure default active accordion height is set
  const activeContent = document.querySelector('.accordion-item.active .accordion-content');
  if (activeContent) {
    activeContent.style.maxHeight = activeContent.scrollHeight + "px";
  }
}

/* --- Scroll triggered Stats Counter --- */
function initStatsCounter() {
  const statElements = document.querySelectorAll('.showcase-stat-val');
  if (statElements.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const limit = parseInt(target.getAttribute('data-target'), 10);
        let current = 0;
        const duration = 1200; // ms
        const stepTime = Math.max(Math.floor(duration / limit), 10);
        
        const timer = setInterval(() => {
          current += Math.ceil(limit / 30);
          if (current >= limit) {
            target.textContent = limit + (target.getAttribute('data-target') > 90 && limit !== 98 ? '+' : '');
            if (limit === 98) target.textContent = limit + '%';
            clearInterval(timer);
          } else {
            target.textContent = current;
          }
        }, stepTime);

        observer.unobserve(target);
      }
    });
  }, observerOptions);

  statElements.forEach(el => observer.observe(el));
}

/* --- Interactive Ocean Depth Widget --- */
const depthData = {
  1: {
    badge: "Module A",
    depth: "0 - 200m",
    title: "Sunlight Zone (Epipelagic)",
    desc: "Where sunlight supports abundant marine life. Students learn about ocean chemistry and reef ecosystems, conducting salinity, turbidity, and chemical water analyses.",
    class: "display-sunlight",
    curriculum: [
      "Water chemistry and pH monitoring protocols",
      "Plankton gathering and microscopy identification",
      "Reef ecosystem food web modeling"
    ]
  },
  2: {
    badge: "Module B",
    depth: "200 - 1000m",
    title: "Twilight Zone (Mesopelagic)",
    desc: "A dim world of shadows. Students study how marine organisms adapt to high pressure and low light through bioluminescence and horizontal migrations.",
    class: "display-twilight",
    curriculum: [
      "Bioluminescent chemical reaction modeling",
      "Thermal ocean layer gradients (thermocline)",
      "Deep sea sensor telemetry simulations"
    ]
  },
  3: {
    badge: "Module C",
    depth: "1000m+",
    title: "Midnight Zone (Bathypelagic & Abyss)",
    desc: "Perpetual darkness and crushing pressure. Students learn about hydrothermal vent chemistries, abyssal plains, and program simulated submersibles to navigate seafloor canyons.",
    class: "display-midnight",
    curriculum: [
      "Hydrothermal vent chemical mapping",
      "Deep seafloor topography and pressure physics",
      "Interactive submersible path programming"
    ]
  }
};

function initDepthWidget() {
  const slider = document.getElementById('depthSlider');
  if (!slider) return;

  slider.addEventListener('input', (e) => {
    updateDepthUI(parseInt(e.target.value, 10));
  });
}

function setDepthZone(zoneIndex) {
  const slider = document.getElementById('depthSlider');
  if (slider) slider.value = zoneIndex;
  updateDepthUI(zoneIndex);
}

function updateDepthUI(zoneIndex) {
  const display = document.getElementById('depthDisplay');
  const badge = document.getElementById('zoneBadge');
  const depth = document.getElementById('zoneDepth');
  const title = document.getElementById('zoneTitle');
  const desc = document.getElementById('zoneDesc');
  const curriculum = document.getElementById('zoneCurriculum');
  
  if (!display) return;

  const data = depthData[zoneIndex];

  // Update classes
  display.className = `widget-display ${data.class}`;
  
  // Update texts
  badge.textContent = data.badge;
  depth.textContent = data.depth;
  title.textContent = data.title;
  desc.textContent = data.desc;

  // Re-build curriculum items
  curriculum.innerHTML = '';
  data.curriculum.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('curriculum-item');
    div.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      <span>${item}</span>
    `;
    curriculum.appendChild(div);
  });

  // Sync tick buttons
  const buttons = document.querySelectorAll('.tick-btn');
  buttons.forEach((btn, idx) => {
    if (idx === zoneIndex - 1) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/* --- Multi-step Form Logic --- */
function initMultiStepForm() {
  const form = document.getElementById('applicationForm');
  const successPanel = document.getElementById('successPanel');
  if (!form) return;

  let currentStep = 1;
  const totalSteps = 4;
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function showStep(step) {
    // Show panels
    for (let i = 1; i <= totalSteps; i++) {
      const panel = document.getElementById(`panel-${i}`);
      const indicator = document.getElementById(`step-indicator-${i}`);
      
      if (i === step) {
        panel.classList.add('active');
        indicator.classList.add('active');
        indicator.classList.remove('completed');
      } else {
        panel.classList.remove('active');
        if (i < step) {
          indicator.classList.add('completed');
          indicator.classList.remove('active');
        } else {
          indicator.classList.remove('completed', 'active');
        }
      }
    }

    // Toggle Back button visibility
    if (step === 1) {
      prevBtn.style.visibility = 'hidden';
    } else {
      prevBtn.style.visibility = 'visible';
    }

    // Adjust Next button text
    if (step === totalSteps) {
      nextBtn.innerHTML = `
        Submit Application
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
      `;
    } else {
      nextBtn.innerHTML = `
        Next
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      `;
    }
  }

  // Validate form panel before allowing progress
  function validateCurrentStep(step) {
    const currentPanel = document.getElementById(`panel-${step}`);
    const requiredInputs = currentPanel.querySelectorAll('[required]');
    let isValid = true;

    // Reset error styling
    requiredInputs.forEach(input => {
      input.style.borderColor = '';
      
      // Basic empty check
      if (input.type === 'checkbox') {
        if (!input.checked) {
          isValid = false;
          input.style.outline = '2px solid rgba(255, 111, 89, 0.5)';
        } else {
          input.style.outline = '';
        }
      } else if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--color-coral)';
      }
      
      // Email format check
      if (input.type === 'email' && input.value.trim()) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(input.value.trim())) {
          isValid = false;
          input.style.borderColor = 'var(--color-coral)';
        }
      }

      // Age range check
      if (input.id === 'childAge' && input.value.trim()) {
        const val = parseInt(input.value, 10);
        if (isNaN(val) || val < 8 || val > 18) {
          isValid = false;
          input.style.borderColor = 'var(--color-coral)';
        }
      }
    });

    return isValid;
  }

  nextBtn.addEventListener('click', () => {
    if (!validateCurrentStep(currentStep)) {
      alert('Please fill out all required fields correctly before continuing.');
      return;
    }

    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    } else {
      // Final Submit via AJAX
      nextBtn.disabled = true;
      nextBtn.textContent = 'Submitting...';

      const formData = new FormData(form);

      fetch("https://formsubmit.co/ajax/I.U.M.Manikarachchige@soton.ac.uk", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          return response.json();
        }
        throw new Error('Network response was not ok.');
      })
      .then(data => {
        form.style.display = 'none';
        successPanel.style.display = 'block';
        successPanel.scrollIntoView({ behavior: 'smooth' });
      })
      .catch(error => {
        console.error('Error submitting form:', error);
        alert('There was an error submitting your application. Please try again or contact us directly at I.U.M.Manikarachchige@soton.ac.uk.');
        nextBtn.disabled = false;
        nextBtn.innerHTML = `
          Submit Application
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        `;
      });
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });
}
