document.addEventListener("DOMContentLoaded", function () {

  // ICONS
  if (window.lucide) {
    lucide.createIcons();
  }

  // CURRENT YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.innerHTML = isOpen
      ? '<i data-lucide="x"></i>'
      : '<i data-lucide="menu"></i>';

    if (window.lucide) lucide.createIcons();
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      if (window.lucide) lucide.createIcons();
    });
  });

  // SWIPER PRODUCT SLIDER
  if (window.Swiper) {
    new Swiper(".product-swiper", {
      slidesPerView: 1.15,
      spaceBetween: 18,
      grabCursor: true,
      speed: 650,
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      breakpoints: {
        600: {
          slidesPerView: 2,
          spaceBetween: 20
        },
        1000: {
          slidesPerView: 3,
          spaceBetween: 25
        }
      }
    });
  }

  // REDUCED MOTION ACCESSIBILITY
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // LENIS SMOOTH SCROLL
  let lenis = null;

  if (!reducedMotion && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }

  // GSAP ANIMATIONS
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {

    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }

    // HERO ENTRANCE
    gsap.from(".hero-kicker", {
      y: 25,
      opacity: 0,
      duration: 1,
      delay: .2
    });

    gsap.from(".hero h1", {
      y: 65,
      opacity: 0,
      duration: 1.1,
      delay: .35,
      ease: "power3.out"
    });

    gsap.from(".hero-description, .hero-actions", {
      y: 25,
      opacity: 0,
      duration: .9,
      delay: .7,
      stagger: .15
    });

    // SIGNATURE FUSION EFFECT
    const leftPanel = document.querySelector(".fusion-panel.left");
    const rightPanel = document.querySelector(".fusion-panel.right");
    const seam = document.querySelector(".fusion-seam");
    const fusionTitle = document.querySelector(".fusion-title");

    const fusionTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".fusion-section",
        start: "top top",
        end: "+=1100",
        scrub: 1.2,
        pin: ".fusion-sticky",
        anticipatePin: 1
      }
    });

    fusionTimeline
      .to(leftPanel, {
        xPercent: -100,
        ease: "none"
      }, 0)
      .to(rightPanel, {
        xPercent: 100,
        ease: "none"
      }, 0)
      .to(seam, {
        opacity: 1,
        scaleY: 1,
        ease: "power2.out"
      }, .35)
      .to(fusionTitle, {
        scale: 1.08,
        opacity: .95
      }, .25);

    // CONTENT REVEALS
    gsap.utils.toArray(".reveal").forEach(element => {
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: .9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      });
    });
  } else {
    document.querySelectorAll(".reveal").forEach(element => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });

    document.querySelectorAll(".fusion-panel").forEach(panel => {
      panel.style.display = "none";
    });

    document.querySelector(".fusion-seam").style.display = "none";
  }

});
