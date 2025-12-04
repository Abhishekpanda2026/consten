// Consten Scripts
(function(){
  // Custom Cursor
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.cursor-follower');
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Check if mouse is over white/light section
    const elementUnderCursor = document.elementFromPoint(e.clientX, e.clientY);
    const isLightSection = elementUnderCursor.closest('.navbar, .section-padding:not(.cta), .footer, .bg-light, .bg-white');
    
    if (isLightSection) {
      cursor.style.opacity = '0';
      follower.style.opacity = '0';
    } else {
      cursor.style.opacity = '1';
      follower.style.opacity = '1';
    }
  });

  // Smooth cursor animation using GSAP ticker
  gsap.ticker.add(() => {
    // Main cursor follows immediately
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    
    // Follower lags behind
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
  });

  // Expand cursor on hover
  const hoverElements = document.querySelectorAll('a, button, .btn, .service-card, .pill');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursor, {
        width: 60,
        height: 60,
        borderWidth: 3,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(follower, {
        scale: 0,
        duration: 0.3,
      });
    });
    
    el.addEventListener('mouseleave', () => {
      gsap.to(cursor, {
        width: 20,
        height: 20,
        borderWidth: 2,
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(follower, {
        scale: 1,
        duration: 0.3,
      });
    });
  });

  // Initialize Lenis smooth scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Register GSAP ScrollTrigger with Lenis
  gsap.registerPlugin(ScrollTrigger);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);

  // GSAP animations for hero shapes
  gsap.from('.shape', {
    scale: 0,
    opacity: 0,
    duration: 1.2,
    stagger: 0.1,
    ease: 'elastic.out(1, 0.5)',
  });

  // Animate hero text
  gsap.from('.hero h1', {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out',
  });

  gsap.from('.btn-hero', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    delay: 0.8,
    ease: 'power2.out',
    clearProps: 'all',
  });

  // Scroll-triggered animations
  gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      y: 60,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power2.out',
    });
  });

  gsap.utils.toArray('.pill').forEach((pill, i) => {
    gsap.from(pill, {
      scrollTrigger: {
        trigger: pill,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      scale: 0,
      opacity: 0,
      duration: 0.5,
      delay: i * 0.05,
      ease: 'back.out(1.7)',
    });
  });

  // Update copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Cookie consent
  const cookieConsent = document.getElementById('cookie-consent');
  const acceptCookies = document.getElementById('accept-cookies');

  if (acceptCookies) {
    acceptCookies.addEventListener('click', function(){
      cookieConsent.style.display = 'none';
      localStorage.setItem('cookiesAccepted', 'true');
    });
  }

  if (cookieConsent && localStorage.getItem('cookiesAccepted') !== 'true') {
    cookieConsent.style.display = 'block';
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      console.log('Newsletter signup:', email);
      alert('Thanks for subscribing!');
      newsletterForm.reset();
    });
  }

  // Hero consult form (demo)
  const consultForm = document.getElementById('hero-consult-form');
  if (consultForm) {
    consultForm.addEventListener('submit', function(e){
      e.preventDefault();
      const data = Object.fromEntries(new FormData(consultForm));
      console.log('Consult request:', data);
      alert('Thanks! Our team will reach out shortly.');
      consultForm.reset();
    });
  }

  // Contact form with backend integration
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Send to backend
      fetch('/submit-contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      .then(response => response.json())
      .then(result => {
        if (result.success) {
          alert(result.message);
          contactForm.reset();
        } else {
          alert('Error: ' + result.message);
        }
      })
      .catch(error => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
      });
    });
  }

  // Number counter animation for stats
  const animateValue = (element, start, end, duration) => {
    const range = end - start;
    const startTime = new Date().getTime();
    const endTime = startTime + duration;
    
    const tick = () => {
      const now = new Date().getTime();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + progress * range);
      
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    
    tick();
  };

  // Initialize counters when elements are in viewport
  const counterElements = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const targetValue = parseInt(element.getAttribute('data-target'));
        animateValue(element, 0, targetValue, 2000);
        observer.unobserve(element);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(element => {
    observer.observe(element);
  });

  // Video controls
  const vid = document.getElementById('brand-video');
  const play = document.querySelector('.video-play');
  if (vid && play) {
    const toggleOverlay = () => { play.style.display = vid.paused ? 'inline-grid' : 'none'; };
    play.addEventListener('click', () => { vid.play(); toggleOverlay(); });
    vid.addEventListener('click', () => { if (vid.paused) { vid.play(); } else { vid.pause(); } toggleOverlay(); });
    vid.addEventListener('play', toggleOverlay);
    vid.addEventListener('pause', toggleOverlay);
    toggleOverlay();
  }
})();

// Scroll animation for About Intro Section
document.addEventListener('DOMContentLoaded', function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add delay to each element for staggered animation
        const elements = entry.target.querySelectorAll('.scroll-animate');
        elements.forEach((el, index) => {
          setTimeout(() => {
            el.classList.add('animate');
          }, index * 150); // 150ms delay between each element
        });
      }
    });
  }, {
    threshold: 0.1 // Trigger when 10% of the element is visible
  });

  // Observe the About Intro Section
  const aboutSection = document.querySelector('#about-intro-section');
  if (aboutSection) {
    observer.observe(aboutSection);
  }
});

// Stats Section Number Animation
document.addEventListener('DOMContentLoaded', function() {
  // Update the selector to match our new section
  const statsSection = document.querySelector('.py-5.bg-light');
  
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate the achievement numbers
          animateValue(document.querySelector('.clients-count'), 0, 50, 2000);
          animateValue(document.querySelector('.years-count'), 0, 5, 2000);
          animateValue(document.querySelector('.projects-count'), 0, 120, 2000);
          
          // Stop observing after animation starts
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5 // Trigger when 50% of the section is visible
    });
    
    observer.observe(statsSection);
  }
});

// Function to animate numbers from 0 to target value
function animateValue(element, start, end, duration) {
  if (!element) return;
  
  const range = end - start;
  const increment = end > start ? 1 : -1;
  const stepTime = Math.abs(Math.floor(duration / range));
  const startTime = new Date().getTime();
  
  const timer = setInterval(() => {
    const now = new Date().getTime();
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * range + start);
    
    if (element.classList.contains('years-count')) {
      element.innerHTML = value + (value < end ? '+' : '') + ' Years';
    } else {
      element.innerHTML = value + '+';
    }
    
    if (progress === 1) {
      clearInterval(timer);
    }
  }, stepTime);
}

// Add ID to the section for the observer
document.addEventListener('DOMContentLoaded', function() {
  const statsSection = document.querySelector('.stats-circle');
  if (statsSection) {
    statsSection.id = 'stats-section';
  }
});
