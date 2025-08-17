// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", function () {
  // Prefer passive listeners for scroll/touch to avoid main-thread blocking
  const passiveOpts = { passive: true };
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Ensure feather icons are rendered when script is loaded with defer
  if (window.feather && typeof window.feather.replace === "function") {
    window.feather.replace();
  }
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle mobile menu
  navToggle.addEventListener("click", function () {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Smooth scrolling for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  // Smooth scrolling for hero buttons
  const heroButtons = document.querySelectorAll(".hero-buttons .btn");
  heroButtons.forEach((button) => {
    if (button.getAttribute("href").startsWith("#")) {
      button.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      });
    }
  });

  // Combined scroll handler (throttled with rAF) for navbar and parallax
  const navbar = document.querySelector(".navbar");
  const hero = document.querySelector(".hero");
  let lastScrollY = 0;
  let ticking = false;

  function onScroll() {
    lastScrollY = window.scrollY || window.pageYOffset;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (navbar) {
          navbar.style.backgroundColor =
            lastScrollY > 50
              ? "rgba(10, 10, 10, 0.98)"
              : "rgba(10, 10, 10, 0.95)";
        }
        if (
          !prefersReducedMotion &&
          hero &&
          lastScrollY < window.innerHeight &&
          window.innerWidth >= 1024
        ) {
          const parallax = lastScrollY * 0.3;
          hero.style.transform = `translateY(${parallax}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, passiveOpts);

  // Fade in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  if (!prefersReducedMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    // Add fade-in class to elements and observe them
    const fadeElements = document.querySelectorAll(
      ".section-header, .project-card, .skill-category, .about-text, .contact-item"
    );
    fadeElements.forEach((el) => {
      el.classList.add("fade-in");
      observer.observe(el);
    });
  } else {
    // Immediately reveal content when reduced motion is preferred
    const fadeElements = document.querySelectorAll(
      ".section-header, .project-card, .skill-category, .about-text, .contact-item"
    );
    fadeElements.forEach((el) => {
      el.classList.add("visible");
    });
  }

  // Add stagger effect to project cards
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Auto-play/pause project videos on visibility
  const videos = document.querySelectorAll(".project-video");
  if (videos.length) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          const container = video.closest(".project-demo");
          if (entry.isIntersecting) {
            // attempt play; ignore errors (e.g., if not allowed)
            const p = video.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
            if (container) container.classList.add("playing");
          } else {
            video.pause();
            if (container) container.classList.remove("playing");
          }
        });
      },
      { threshold: 0.5 }
    );
    videos.forEach((v) => videoObserver.observe(v));
  }

  // Add enhanced hover effects to project cards
  projectCards.forEach((card) => {
    const demoPlaceholder = card.querySelector(".demo-placeholder");

    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px) scale(1.02)";
      if (demoPlaceholder) {
        const icon = demoPlaceholder.querySelector("i");
        if (icon) {
          icon.style.transform = "scale(1.2)";
          icon.style.color = "#00ff87";
        }
      }
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
      if (demoPlaceholder) {
        const icon = demoPlaceholder.querySelector("i");
        if (icon) {
          icon.style.transform = "scale(1)";
          icon.style.color = "#00ff87";
        }
      }
    });

    // Add click effect to demo placeholder
    if (demoPlaceholder) {
      demoPlaceholder.addEventListener("click", function () {
        // Add a pulse animation
        this.style.animation = "pulse 0.6s ease-in-out";
        setTimeout(() => {
          this.style.animation = "";
        }, 600);
      });
    }
  });

  // Add typing effect to hero title (optional enhancement)
  const heroTitle = document.querySelector(".hero-title");
  const titleText = heroTitle.textContent;
  let index = 0;

  function typeWriter() {
    if (index < titleText.length) {
      heroTitle.textContent = titleText.slice(0, index + 1);
      index++;
      setTimeout(typeWriter, 100);
    }
  }

  // Uncomment the line below if you want the typing effect
  // heroTitle.textContent = '';
  // typeWriter();

  // Parallax is handled inside the combined onScroll above

  // Add click effect to buttons
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add loading animation for images
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
    img.style.opacity = "0";
    img.style.transition = "opacity 0.3s ease";
  });

  // Add enhanced copy email functionality
  const emailLink = document.querySelector('a[href^="mailto:"]');
  if (emailLink) {
    emailLink.addEventListener("click", function (e) {
      e.preventDefault();
      const email = this.textContent;
      const contactItem = this.closest(".contact-item");

      // Try to copy to clipboard
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(email)
          .then(() => {
            // Show temporary success message with visual feedback
            const originalText = this.textContent;
            this.textContent = "✓ Email copied!";

            if (contactItem) {
              contactItem.style.background =
                "linear-gradient(135deg, rgba(0, 255, 135, 0.2), rgba(59, 130, 246, 0.2))";
              contactItem.style.borderColor = "#00ff87";
              contactItem.style.transform = "scale(1.02)";
            }

            setTimeout(() => {
              this.textContent = originalText;
              if (contactItem) {
                contactItem.style.background = "";
                contactItem.style.borderColor = "";
                contactItem.style.transform = "";
              }
            }, 2000);
          })
          .catch(() => {
            // Fallback: open email client
            window.location.href = `mailto:${email}`;
          });
      } else {
        // Fallback: open email client
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Active navigation highlight via IntersectionObserver (more efficient)
  const sections = document.querySelectorAll("section[id]");
  const navLinksAll = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute("id");
        if (entry.isIntersecting) {
          navLinksAll.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    },
    { rootMargin: "-50% 0px -40% 0px", threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));
});

// Add CSS for ripple effect and animations
const style = document.createElement("style");
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .nav-link.active {
        color: #00ff87 !important;
    }
    
    .nav-link.active::after {
        width: 80% !important;
    }
    
    .demo-placeholder {
        cursor: pointer;
    }
    
    .demo-placeholder:hover {
        transform: scale(1.02);
    }
`;
document.head.appendChild(style);

// Add smooth entrance animations
window.addEventListener("load", function () {
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(50px)";

    setTimeout(() => {
      heroContent.style.transition = "all 1s ease-out";
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }, 300);
  }

  // Add staggered animation to skill categories
  const skillCategories = document.querySelectorAll(".skill-category");
  skillCategories.forEach((category, index) => {
    category.style.animationDelay = `${index * 0.2}s`;
  });
});
