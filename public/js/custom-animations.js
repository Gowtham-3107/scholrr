!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);

{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Scholr",
  "url": "/",
  "description": "Medical school admissions consulting providing personalized guidance, application strategy, interview preparation, and expert mentorship for future doctors.",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "1397",
    "bestRating": "5"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Admissions Consulting",
    "email": "hello@scholr.com"
  }
}

{
  "items": [
    {
      "url": "/assets/6a5c4a2370221493cafb5050_photo-1532094349884-543bc11b234d.jpeg",
      "type": "image",
      "alt": ""
    }
  ],
  "group": ""
}

{
  "items": [
    {
      "url": "/assets/6a5c4a22e35f7d144361f925_photo-1551601651-2a8555f1a136.jpeg",
      "type": "image",
      "alt": ""
    }
  ],
  "group": ""
}

{
  "items": [
    {
      "url": "/assets/6a5c4a2272facf8781a17b4c_photo-1579684385127-1ef15d508118.jpeg",
      "type": "image",
      "alt": ""
    }
  ],
  "group": ""
}

{
  "items": [
    {
      "url": "/assets/6a5c4a212942b45ec42cdc69_photo-1567168544813-cc03465b4fa8.jpeg",
      "type": "image",
      "alt": ""
    }
  ],
  "group": ""
}

document.addEventListener("click", function(e) {
    if (!e.isTrusted) return;
    const amount = Math.floor(Math.random() * 3) + 1;;

    for (let i = 0; i < amount; i++) {
      const dot = document.createElement("span");
      dot.className = "click-dot";

      const size = Math.random() * 5 + 5;
      dot.style.width = size + "px";
      dot.style.height = size + "px";

      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";

      const x = (Math.random() - 0.5) * 120;
      const y = Math.random() * 120 + 40;

      dot.style.setProperty("--x", x + "px");
      dot.style.setProperty("--y", y + "px");

      document.body.appendChild(dot);

      setTimeout(() => {
        dot.remove();
      }, 1500);
    }
  });

document.addEventListener("click", function(e) {
    const amount = 7;

    for (let i = 0; i < amount; i++) {
      const cap = document.createElement("img");
      cap.className = "click-cap";
      cap.src = "/assets/6a47128d02795540f3e594fe_cap-red.svg";

      const size = Math.random() * 10 + 16;
      cap.style.width = size + "px";
      cap.style.height = size + "px";

      cap.style.left = e.clientX + "px";
      cap.style.top = e.clientY + "px";

      const x = (Math.random() - 0.5) * 140;
      const y = Math.random() * 120 + 50;
      const r = (Math.random() - 0.5) * 180;

      cap.style.setProperty("--x", x + "px");
      cap.style.setProperty("--y", y + "px");
      cap.style.setProperty("--r", r + "deg");

      document.body.appendChild(cap);

      setTimeout(() => {
        cap.remove();
      }, 1700);
    }
  });

// Initialize Lenis
const lenis = new Lenis({
	lerp: 0.1,
});


// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

document.addEventListener("DOMContentLoaded", function() {
document.querySelectorAll('div[data-value="English"]').forEach(function(el) {
el.outerHTML = '<img src="/assets/6a4bdefc89c99b4a501cb814_usa.svg" style="width: 2rem;">';
});
document.querySelectorAll('div[data-value="English (Canada)"]').forEach(function(el) {
el.outerHTML = '<img src="/assets/6a4bdefc5504c5601fbf96fe_canada.svg" style="width: 2rem;">';
});
});

(function () {
const EXIT_DURATION = 830;
let isExiting = false;

const cover = document.createElement('div');
cover.className = 'page-transition-cover';
document.body.appendChild(cover);

document.addEventListener('click', function (e) {
const link = e.target.closest('a');
if (!link || isExiting) return;

const href = link.getAttribute('href');

if (
!href ||
href.startsWith('#') ||
href.startsWith('mailto:') ||
href.startsWith('tel:') ||
link.target === '_blank' ||
link.hasAttribute('download') ||
link.classList.contains('no-transition')
) return;

const url = new URL(href, window.location.origin);

if (url.origin !== window.location.origin) return;
if (url.pathname === window.location.pathname && url.search === window.location.search) return;

e.preventDefault();
isExiting = true;

document.querySelector('.button-page-exit')?.click();

setTimeout(function () {
cover.classList.add('is-active');

setTimeout(function () {
window.location.href = url.href;
}, 80);
}, EXIT_DURATION - 120);
}, true);
})();

window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {

      /* ── Insights slider ── */
      var swiperInsights = new Swiper('.swiper.is-insights', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 38,
        grabCursor: true,
        navigation: {
          nextEl: '.swiper-arrow-insights.is-next',
          prevEl: '.swiper-arrow-insights.is-prev',
        },
        pagination: {
          el: '.swiper-pagination.is-insights',
          type: 'bullets',
          clickable: true,
          bulletClass: 'swiper-bullet is-insights',
          bulletActiveClass: 'is-active',
          bulletElement: 'button',
        },
        breakpoints: {
          768: {
            slidesPerView: 2,
          },
        },
      });

      /* ── Testimonial slider ── */
      var swiperTestimonial = new Swiper('.swiper.is-testimonial', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 18,
        grabCursor: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        },
        pagination: {
          el: '.swiper-pagination.is-testimonial',
          type: 'bullets',
          clickable: true,
          bulletClass: 'swiper-bullet is-testimonial',
          bulletActiveClass: 'is-active',
          bulletElement: 'button',
        },
        breakpoints: {
          768: {
            slidesPerView: 3,
          },
        },
      });

      /* ── Doctors slider ── */
      var swiperDoctors = new Swiper('.swiper.doctors', {
        slidesPerView: 'auto',
        spaceBetween: 16,
        grabCursor: true,
        centeredSlides: true,
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        },
        breakpoints: {
          0: {
            slidesPerView: 1,
            centeredSlides: false,
            spaceBetween: 16,
          },
          668: {
            slidesPerView: 'auto',
            centeredSlides: true,
            spaceBetween: 16,
          },
        },
      });

    }, 300);
  });

var Webflow = Webflow || [];
Webflow.push(function () {
  var tabTimeout;
  clearTimeout(tabTimeout);
  tabLoop();
  function tabLoop() {
    tabTimeout = setTimeout(function() {
      var $next = $('.tabs-list').children('.w--current:first').next();
      if($next.length) {
        if ($(".menu-button").hasClass("w--open")) {
          tabLoop();
        } else {
          $next.removeAttr("href").click();
        }
      } else {
        if ($(".menu-button").hasClass("w--open")) {
          tabLoop();
        } else {
          $('.tab-text-box:first').removeAttr("href").click();
        }
      }
    }, 5000);
  }
  $('.tab-text-box').click(function() {
    clearTimeout(tabTimeout);
    tabLoop();
  });
});

const stackSlider = document.querySelector(".stack-slider");
const stackSlides = document.querySelector(".stack-slides");
const prevButton = document.querySelector(".stack-prev");
const nextButton = document.querySelector(".stack-next");
const paginationWrapper = document.querySelector(".stack-pagination");

let currentIndex = 0;
let isSliderAnimating = false;
let totalSlides = 0;

const stackConfig = {
  visibleSlides: 3,
  scaleStep: 0.08,
  yStepBreakpoints: {
    mobile: 10,
    tablet: 9,
    desktop: 8,
    large: 7
  },
  zStep: 10
};

function getCurrentYStep() {
  const width = window.innerWidth;
  if (width < 640) return stackConfig.yStepBreakpoints.mobile;
  else if (width < 1024) return stackConfig.yStepBreakpoints.tablet;
  else if (width < 1440) return stackConfig.yStepBreakpoints.desktop;
  else return stackConfig.yStepBreakpoints.large;
}

function buildPagination() {
  if (!paginationWrapper) return;
  paginationWrapper.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.classList.add('stack-bullet');
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', function () {
      if (isSliderAnimating || i === currentIndex) return;
      currentIndex = i;
      updatePagination();
      const allSlides = document.querySelectorAll(".stack-slide");
      const yStep = getCurrentYStep();
      isSliderAnimating = true;
      let animationsComplete = 0;
      const totalAnimations = allSlides.length;
      allSlides.forEach((slide, j) => {
        const relativePosition = (j - currentIndex + totalSlides) % totalSlides;
        if (relativePosition < stackConfig.visibleSlides) {
          const scale = 1 - (relativePosition * stackConfig.scaleStep);
          const yOffset = -(relativePosition * yStep);
          const zIndex = stackConfig.visibleSlides - relativePosition;
          const opacity = 1 - (relativePosition * 0.3);
          gsap.set(slide, { display: "block" });
          gsap.to(slide, {
            scale, yPercent: yOffset,
            z: relativePosition * stackConfig.zStep,
            zIndex, opacity,
            duration: 0.8, ease: "power3.inOut",
            onComplete: function () {
              animationsComplete++;
              if (animationsComplete === totalAnimations) isSliderAnimating = false;
            }
          });
        } else {
          gsap.to(slide, {
            opacity: 0, duration: 0.6, ease: "power2.inOut",
            onComplete: function () {
              gsap.set(slide, { display: "none" });
              animationsComplete++;
              if (animationsComplete === totalAnimations) isSliderAnimating = false;
            }
          });
        }
      });
    });
    paginationWrapper.appendChild(dot);
  }
}

function updatePagination() {
  if (!paginationWrapper) return;
  const dots = paginationWrapper.querySelectorAll('.stack-bullet');
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === currentIndex);
  });
}

function initializeStackSlider() {
  const allSlides = document.querySelectorAll(".stack-slide");
  totalSlides = allSlides.length;
  allSlides.forEach((slide, i) => {
    updateSlidePosition(slide, i);
  });
  buildPagination();
}

function updateSlidePosition(slide, position) {
  const relativePosition = position - currentIndex;
  const yStep = getCurrentYStep();
  if (relativePosition >= 0 && relativePosition < stackConfig.visibleSlides) {
    const scale = 1 - (relativePosition * stackConfig.scaleStep);
    const yOffset = -(relativePosition * yStep);
    const zIndex = stackConfig.visibleSlides - relativePosition;
    const opacity = 1 - (relativePosition * 0.3);
    gsap.set(slide, {
      scale, yPercent: yOffset,
      z: relativePosition * stackConfig.zStep,
      zIndex, opacity, display: "block"
    });
  } else {
    gsap.set(slide, { opacity: 0, display: "none" });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initializeStackSlider();
});

let resizeTimeout;
window.addEventListener("resize", function () {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(function () {
    const allSlides = document.querySelectorAll(".stack-slide");
    allSlides.forEach((slide, i) => updateSlidePosition(slide, i));
  }, 150);
});

if (nextButton) {
  nextButton.addEventListener("click", function () {
    handleSlideChange("next");
  });
}

if (prevButton) {
  prevButton.addEventListener("click", function () {
    handleSlideChange("prev");
  });
}

function handleSlideChange(direction) {
  if (isSliderAnimating) return;
  isSliderAnimating = true;
  if (direction === "next") animateNext();
  else animatePrev();
}

function animateNext() {
  const allSlides = document.querySelectorAll(".stack-slide");
  const yStep = getCurrentYStep();
  currentIndex = (currentIndex + 1) % totalSlides;
  updatePagination();
  let animationsComplete = 0;
  const totalAnimations = allSlides.length;
  allSlides.forEach((slide, i) => {
    const relativePosition = (i - currentIndex + totalSlides) % totalSlides;
    if (relativePosition < stackConfig.visibleSlides) {
      const scale = 1 - (relativePosition * stackConfig.scaleStep);
      const yOffset = -(relativePosition * yStep);
      const zIndex = stackConfig.visibleSlides - relativePosition;
      const opacity = 1 - (relativePosition * 0.3);
      gsap.set(slide, { display: "block" });
      gsap.to(slide, {
        scale, yPercent: yOffset,
        z: relativePosition * stackConfig.zStep,
        zIndex, opacity,
        duration: 0.8, ease: "power3.inOut",
        onComplete: function () {
          animationsComplete++;
          if (animationsComplete === totalAnimations) isSliderAnimating = false;
        }
      });
    } else {
      gsap.to(slide, {
        opacity: 0, duration: 0.6, ease: "power2.inOut",
        onComplete: function () {
          gsap.set(slide, { display: "none" });
          animationsComplete++;
          if (animationsComplete === totalAnimations) isSliderAnimating = false;
        }
      });
    }
  });
}

function animatePrev() {
  const allSlides = document.querySelectorAll(".stack-slide");
  const yStep = getCurrentYStep();
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updatePagination();
  let animationsComplete = 0;
  const totalAnimations = allSlides.length;
  allSlides.forEach((slide, i) => {
    const relativePosition = (i - currentIndex + totalSlides) % totalSlides;
    if (relativePosition < stackConfig.visibleSlides) {
      const scale = 1 - (relativePosition * stackConfig.scaleStep);
      const yOffset = -(relativePosition * yStep);
      const zIndex = stackConfig.visibleSlides - relativePosition;
      const opacity = 1 - (relativePosition * 0.3);
      gsap.set(slide, { display: "block" });
      gsap.to(slide, {
        scale, yPercent: yOffset,
        z: relativePosition * stackConfig.zStep,
        zIndex, opacity,
        duration: 0.8, ease: "power3.inOut",
        onComplete: function () {
          animationsComplete++;
          if (animationsComplete === totalAnimations) isSliderAnimating = false;
        }
      });
    } else {
      gsap.to(slide, {
        opacity: 0, duration: 0.6, ease: "power2.inOut",
        onComplete: function () {
          gsap.set(slide, { display: "none" });
          animationsComplete++;
          if (animationsComplete === totalAnimations) isSliderAnimating = false;
        }
      });
    }
  });
}


// Cookie Preferences Banner & Modal Handler
(function () {
  function initCookieConsent() {
    var banner = document.querySelector('[fs-cc="banner"]');
    var preferences = document.querySelector('[fs-cc="preferences"]');
    if (!banner) return;

    if (localStorage.getItem('scholr_cookie_consent')) {
      banner.style.display = 'none';
    }

    function dismissAll(status) {
      banner.style.display = 'none';
      if (preferences) preferences.style.display = 'none';
      if (status) {
        try {
          localStorage.setItem('scholr_cookie_consent', status);
        } catch (e) {}
      }
    }

    document.querySelectorAll('[fs-cc="close"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        dismissAll('dismissed');
      });
    });

    document.querySelectorAll('[fs-cc="allow"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        dismissAll('allowed');
      });
    });

    document.querySelectorAll('[fs-cc="submit"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        dismissAll('saved');
      });
    });

    document.querySelectorAll('[fs-cc="open-preferences"]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (preferences) {
          preferences.style.display = 'flex';
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieConsent);
  } else {
    initCookieConsent();
  }
})();
